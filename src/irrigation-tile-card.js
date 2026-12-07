import { LitElement, html, css } from 'lit';

/* ------------------------------------------------------------------ *
 * Irrigation Tile Card
 *
 * A single-tile controller for the ESPHome `sprinkler` component.
 *
 * The sprinkler component does not expose "queue" or "time remaining"
 * as entities, so both are derived here:
 *   - running zone : whichever valve switch is currently `on`
 *   - time left    : run_duration x multiplier - elapsed since the
 *                    valve's `last_changed`
 *   - queue        : the enabled zones that follow the running zone in
 *                    cycle order (auto-advance on) — the exact walk the
 *                    controller itself performs
 * ------------------------------------------------------------------ */

const RING_R = 52;
const RING_C = 2 * Math.PI * RING_R;

// The firmware opens the pump/valve slightly before the distribution valve
// (pump_start_valve_delay), so give it a grace period before concluding that
// some other, unmanaged valve is what's actually running.
const UNMANAGED_GRACE_MS = 5000;

const clamp = (n, lo, hi) => Math.min(hi, Math.max(lo, n));

/** 3725 -> "1:02:05", 125 -> "2:05" */
function fmtClock(totalSeconds) {
  const s = Math.max(0, Math.round(totalSeconds));
  const h = Math.floor(s / 3600);
  const m = Math.floor((s % 3600) / 60);
  const sec = s % 60;
  const pad = (v) => String(v).padStart(2, '0');
  return h > 0 ? `${h}:${pad(m)}:${pad(sec)}` : `${m}:${pad(sec)}`;
}

/** 3600 -> "1 h", 900 -> "15 min", 45 -> "45 s" */
function fmtDuration(totalSeconds) {
  const s = Math.max(0, Math.round(totalSeconds));
  if (s < 60) return `${s} s`;
  const h = Math.floor(s / 3600);
  const m = Math.round((s % 3600) / 60);
  if (h && m) return `${h} h ${m} min`;
  if (h) return `${h} h`;
  return `${m} min`;
}

function fmtClockTime(date) {
  return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
}

/** 1 -> "1st", 2 -> "2nd", 11 -> "11th" */
function ordinal(n) {
  const suffixes = ['th', 'st', 'nd', 'rd'];
  const v = n % 100;
  return n + (suffixes[(v - 20) % 10] || suffixes[v] || suffixes[0]);
}

class IrrigationTileCard extends LitElement {
  constructor() {
    super();
    this._config = null;
    this._hass = null;
    this._now = Date.now();
    this._done = new Set();
    this._prevRunningKey = null;
    this._lastSignature = null;
    this._tick = null;
  }

  /* ----------------------------- lifecycle ---------------------------- */

  connectedCallback() {
    super.connectedCallback();
    if (!this._tick) {
      this._tick = window.setInterval(() => {
        this._now = Date.now();
        const cfg = this._config;
        if (!cfg || !this._hass) return;
        // Keep counting while anything is active: a listed zone, or the
        // controller running something this card doesn't list.
        if (cfg.zones.some((z) => this._isOn(z.valve)) || this._isOn(cfg.main)) {
          this.requestUpdate();
        }
      }, 1000);
    }
  }

  disconnectedCallback() {
    super.disconnectedCallback();
    if (this._tick) {
      clearInterval(this._tick);
      this._tick = null;
    }
  }

  /* ------------------------------- hass ------------------------------- */

  set hass(hass) {
    const previous = this._hass;
    this._hass = hass;
    this._now = Date.now();

    // Re-render only when something this card actually reads has changed,
    // so a busy instance doesn't re-render the card several times a second.
    const signature = this._signature(hass);
    if (signature !== this._lastSignature) {
      this._lastSignature = signature;
      this.requestUpdate();
    } else if (!previous) {
      this.requestUpdate();
    }
  }

  get hass() {
    return this._hass;
  }

  _entities() {
    const cfg = this._config;
    if (!cfg) return [];
    return [
      cfg.main,
      cfg.autoAdvance,
      cfg.reverse,
      cfg.queueEnable,
      cfg.multiplier,
      cfg.repeat,
      cfg.skip,
      ...cfg.zones.flatMap((z) => [z.valve, z.duration, z.enabled]),
    ].filter(Boolean);
  }

  _signature(hass) {
    if (!hass) return '';
    return this._entities()
      .map((id) => {
        const s = hass.states[id];
        return s ? `${id}:${s.state}:${s.last_changed}` : `${id}:-`;
      })
      .join('|');
  }

  /* ------------------------------ config ------------------------------ */

  setConfig(config) {
    if (!config || !Array.isArray(config.zones) || config.zones.length === 0) {
      throw new Error('irrigation-tile-card: `zones` must be a non-empty list.');
    }
    const zones = config.zones.map((zone, index) => {
      const valve = zone.valve || zone.entity;
      if (!valve) {
        throw new Error(`irrigation-tile-card: zones[${index}] is missing \`valve\`.`);
      }
      return {
        name: zone.name || valve.replace(/^switch\./, '').replace(/_/g, ' '),
        valve,
        // Convention: number.<stem>_run_duration pairs with switch.<stem>
        duration: zone.duration || valve.replace(/^switch\./, 'number.') + '_run_duration',
        enabled: zone.enabled || null,
        icon: zone.icon || 'mdi:water',
        // 0-based position in the ESPHome `valves:` list, needed to drive the
        // controller's queue actions. Defaults to the position in `zones:`,
        // which matches whenever those two lists are in the same order.
        valveIndex:
          Number.isInteger(zone.valve_index) && zone.valve_index >= 0
            ? zone.valve_index
            : index,
      };
    });

    // Groups are ordered valve lists driven by a script that queues each zone
    // and calls start_from_queue. Members may be given as a valve entity id or
    // as a zone `name`; resolving both keeps the config readable, and rejecting
    // unknown members catches typos that would otherwise fail silently.
    const byValve = new Map(zones.map((z) => [z.valve, z]));
    const byName = new Map(zones.map((z) => [z.name.toLowerCase(), z]));

    const groups = (config.groups || []).map((group, index) => {
      if (!group || !group.name) {
        throw new Error(`irrigation-tile-card: groups[${index}] is missing \`name\`.`);
      }
      if (!Array.isArray(group.zones) || group.zones.length === 0) {
        throw new Error(
          `irrigation-tile-card: group "${group.name}" must list at least one zone in \`zones\`.`
        );
      }

      const members = group.zones.map((entry) => {
        const key = typeof entry === 'string' ? entry : entry?.valve;
        if (!key) {
          throw new Error(
            `irrigation-tile-card: group "${group.name}" has an entry with no \`valve\`.\n` +
              `  Use a valve entity id or one of the zone names.`
          );
        }
        const zone = byValve.get(key) || byName.get(key.toLowerCase());
        if (!zone) {
          throw new Error(
            `irrigation-tile-card: group "${group.name}" references \`${key}\`, ` +
              `which is not one of this card's zones.`
          );
        }
        return zone;
      });

      return {
        name: group.name,
        icon: group.icon || 'mdi:water-sync',
        // Full zone objects: the queue path needs each member's valve index.
        members,
        zones: members.map((zone) => zone.valve),
        // Optional: an HA script that runs the group. When absent the card
        // drives the ESPHome queue actions itself.
        script: group.script || null,
        // Optional helper that is ON for the whole group run. When present
        // the card knows exactly which group is active; without it the card
        // has to infer (see _model).
        running: group.running || null,
      };
    });

    this._config = {
      name: config.name || 'Irrigation',
      icon: config.icon || 'mdi:sprinkler-variant',
      // ESPHome device name, used to target its actions when a group has no
      // script. Defaults to nothing so a script-based setup needs no change.
      prefix: config.prefix || null,
      main: config.main || null,
      autoAdvance: config.auto_advance || null,
      reverse: config.reverse || null,
      queueEnable: config.queue_enable || null,
      multiplier: config.multiplier || null,
      repeat: config.repeat || null,
      skip: config.skip || null,
      showModes: config.show_modes !== false,
      showQueue: config.show_queue !== false,
      groups,
      zones,
    };
    this._done = new Set();
    this._prevRunningKey = null;
    this._lastSignature = null;
    this.requestUpdate();
  }

  getCardSize() {
    const base = this._config?.showQueue === false ? 3 : 5;
    return base + (this._config?.groups?.length ? 1 : 0);
  }

  getGridOptions() {
    return { columns: 12, min_columns: 6, rows: 'auto' };
  }

  /* ------------------------------ readers ----------------------------- */

  _state(id) {
    return id ? this._hass?.states?.[id] : undefined;
  }

  _isOn(id) {
    return this._state(id)?.state === 'on';
  }

  /** Numeric state, normalised to seconds where the entity is a duration. */
  _num(id, { duration = false } = {}) {
    const s = this._state(id);
    if (!s) return null;
    const value = Number(s.state);
    if (!Number.isFinite(value)) return null;
    if (!duration) return value;
    const unit = s.attributes?.unit_of_measurement;
    return unit === 'min' ? value * 60 : value;
  }

  /* ------------------------------- model ------------------------------ */

  _model() {
    const cfg = this._config;
    if (!cfg || !this._hass) return null;

    const multiplier = this._num(cfg.multiplier) ?? 1;
    const repeat = this._num(cfg.repeat) ?? 0;
    const reverse = this._isOn(cfg.reverse);
    const autoAdvance = this._isOn(cfg.autoAdvance);
    const queueEnabled = this._isOn(cfg.queueEnable);
    const mainOn = this._isOn(cfg.main);

    const zones = cfg.zones.map((zone) => {
      const state = this._state(zone.valve);
      const rawDuration = this._num(zone.duration, { duration: true }) ?? 0;
      const enabled = zone.enabled ? this._isOn(zone.enabled) : true;
      const running = state?.state === 'on';
      const available = !!state && state.state !== 'unavailable';

      let remaining = 0;
      let elapsed = 0;
      let total = 0;
      if (running && state?.last_changed) {
        total = clamp(rawDuration * multiplier, 0, Infinity);
        const startedAt = new Date(state.last_changed).getTime();
        elapsed = clamp((this._now - startedAt) / 1000, 0, Infinity);
        remaining = clamp(total - elapsed, 0, total);
      }

      return {
        ...zone,
        state,
        enabled,
        running,
        available,
        rawDuration,
        total: running ? total : rawDuration * multiplier,
        elapsed: running ? elapsed : 0,
        remaining: running ? remaining : rawDuration * multiplier,
      };
    });

    const running = zones.find((z) => z.running) || null;

    // The controller can be running a valve this card doesn't list (disabled
    // here but not in ESPHome, or deliberately left out). Detect it so the
    // card doesn't claim to be idle or "Starting…" forever.
    const mainState = this._state(cfg.main);
    const mainElapsedMs =
      mainOn && mainState?.last_changed
        ? this._now - new Date(mainState.last_changed).getTime()
        : 0;

    // Reset completion tracking whenever the controller is fully idle.
    if (!mainOn) {
      if (this._done.size) this._done = new Set();
      this._prevRunningKey = null;
    } else if (running) {
      if (this._prevRunningKey && this._prevRunningKey !== running.valve) {
        this._done.add(this._prevRunningKey);
      }
      this._prevRunningKey = running.valve;
    } else if (this._prevRunningKey) {
      // Controller is on but no valve is active — the short gap the firmware
      // leaves between zones. Keep the finished zone marked as done.
      this._done.add(this._prevRunningKey);
    }

    // Cycle order — the exact sequence the controller walks.
    const cycle = zones.filter((z) => z.enabled);
    const ordered = reverse ? [...cycle].reverse() : cycle;

    // Which group is running?
    //
    // A group run is driven by `start_from_queue`, which turns auto-advance OFF
    // — so unlike a full cycle it can't be identified by auto-advance alone.
    //
    // Precise case: the group declares a `running` helper, set by its script.
    // Fallback: infer from "auto-advance off and the active valve belongs to
    // this group". The fallback cannot tell a group run from tapping one of the
    // group's zones by hand, so the running helper is worth wiring up.
    const declaredGroup =
      mainOn && !autoAdvance
        ? (cfg.groups || []).find((group) => group.running && this._isOn(group.running)) || null
        : null;

    const activeGroup =
      declaredGroup ||
      (running && !autoAdvance
        ? (cfg.groups || []).find((group) => group.zones.includes(running.valve)) || null
        : null);

    // A declared group can be mid-gap between zones with nothing active, which
    // is a legitimate group run rather than an unmanaged valve.
    const groupHoldsController =
      !!declaredGroup && mainOn && !running;

    // The controller can be running a valve this card doesn't list (disabled
    // here but not in ESPHome, or deliberately left out). Detect it so the
    // card doesn't claim to be idle or "Starting…" forever. Declared over
    // anonymous valves: a valve running during a known group is expected.
    const unmanaged =
      mainOn &&
      !running &&
      !groupHoldsController &&
      !activeGroup &&
      mainElapsedMs > UNMANAGED_GRACE_MS;

    // `queue` drives the per-zone "next" badges and is kept unique.
    // `queueSeconds` accounts for the extra passes implied by `repeat`.
    let queue = [];
    let queueSeconds = 0;
    let groupPosition = null;

    if (activeGroup && running) {
      // Group members run in the order the group lists them, and queued valves
      // ignore their enable switches, so group order is authoritative here.
      const idx = activeGroup.zones.indexOf(running.valve);
      groupPosition = idx + 1;
      queue = activeGroup.zones
        .slice(idx + 1)
        .map((valve) => zones.find((z) => z.valve === valve))
        .filter(Boolean);
      queueSeconds = queue.reduce((sum, z) => sum + z.total, 0);
    } else if (running) {
      const idx = ordered.findIndex((z) => z.valve === running.valve);
      // A full cycle is only in progress when auto-advance is enabled;
      // switching a single valve on forces auto-advance off.
      if (autoAdvance && idx >= 0) {
        queue = ordered.slice(idx + 1);
        queueSeconds = queue.reduce((sum, z) => sum + z.total, 0);
        if (repeat > 0) {
          const passSeconds = ordered.reduce((sum, z) => sum + z.total, 0);
          queueSeconds += passSeconds * repeat;
        }
      }
    }

    const currentSeconds = running ? running.remaining : 0;
    const enabledTotal = ordered.reduce((sum, z) => sum + z.total, 0);

    return {
      zones,
      running,
      unmanaged,
      mainElapsed: mainOn ? Math.max(0, mainElapsedMs / 1000) : 0,
      queue,
      groups: cfg.groups || [],
      activeGroup,
      groupHoldsController,
      groupPosition,
      groupSize: activeGroup ? activeGroup.zones.length : 0,
      autoAdvance,
      reverse,
      queueEnabled,
      mainOn,
      multiplier,
      repeat,
      enabledTotal,
      remainingTotal: currentSeconds + queueSeconds,
      cycleTotal: enabledTotal,
      done: this._done,
    };
  }

  /* ----------------------------- actions ------------------------------ */

  _call(domain, service, entityId, data = {}) {
    if (!entityId) return;
    this._hass.callService(domain, service, { entity_id: entityId, ...data });
  }

  _toggle(domain, entityId) {
    this._call(domain, this._isOn(entityId) ? 'turn_off' : 'turn_on', entityId);
  }

  _onMaster() {
    // main_switch on -> start_full_cycle, off -> shutdown
    this._toggle('switch', this._config.main);
  }

  _onZone(zone) {
    if (zone.running) {
      // Turning a running valve off shuts the controller down.
      this._call('switch', 'turn_off', zone.valve);
    } else {
      // Turns auto-advance off and runs just this valve for its duration.
      this._call('switch', 'turn_on', zone.valve);
    }
  }

  _stop() {
    if (this._config.main) {
      this._call('switch', 'turn_off', this._config.main);
    } else {
      for (const zone of this._model()?.zones ?? []) {
        if (zone.running) this._call('switch', 'turn_off', zone.valve);
      }
    }
  }

  /**
   * End the running zone early and move to the next one.
   *
   * Turning a valve switch off calls `sprinkler.shutdown` in firmware, which
   * would kill the whole cycle, so this drives the controller's own
   * `next_valve` action instead — exposed as a button entity in ESPHome.
   */
  _skip() {
    this._call('button', 'press', this._config.skip);
  }

  /**
   * Start a group.
   *
   * Preferred: drive the controller directly through the queue actions
   * exposed by the ESPHome config (`examples/esphome-actions.yaml`). That needs
   * no HA-side scripting at all — the card sequence is:
   *   clear_queue -> queue_zone x N -> start_queue
   *
   * Fallback: if the group names a `script:`, call it instead. That keeps
   * older configs working and lets someone put extra logic around the run.
   *
   * `script.turn_on` rather than `script.<name>` because the entity id is what
   * the config declares.
   */
  _startGroup(group) {
    if (!group) return;
    if (group.script) {
      this._hass.callService('script', 'turn_on', { entity_id: group.script });
      return;
    }
    if (!this._canDriveQueue(group)) return;

    const { prefix } = this._config;
    // ESPHome exposes user-defined actions as esphome.<node_name>_<action> --
    // the node name is part of the service name, not a target.
    const call = (action, data) =>
      this._hass.callService('esphome', `${prefix}_${action}`, data || {});

    call('clear_queue');
    for (const zone of group.members) {
      if (zone.valveIndex === null) continue;
      call('queue_zone', { valve: zone.valveIndex });
    }
    call('start_queue');
  }

  /**
   * True when this group can be driven without a script: it declares no
   * script, has a device prefix, every member has a valve index, and those
   * actions actually exist in Home Assistant.
   */
  _canDriveQueue(group) {
    if (group.script) return true;
    const { prefix } = this._config;
    if (!prefix) return false;
    if (group.members.some((zone) => zone.valveIndex === null)) return false;
    return this._hasEsphomeActions();
  }

  /**
   * Does Home Assistant know the queue actions for this device?
   *
   * Checked rather than assumed: without the ESPHome `api: actions:` block the
   * services simply don't exist, and calling one fails with a message the card
   * can't surface. Better to disable the button and say why.
   */
  _hasEsphomeActions() {
    const services = this._hass?.services?.esphome;
    const prefix = this._config?.prefix;
    if (!services || !prefix) return false;
    return ['clear_queue', 'queue_zone', 'start_queue'].every(
      (action) => !!services[`${prefix}_${action}`]
    );
  }

  _groupUnavailableReason(group) {
    if (group.script) return null;
    if (!this._config.prefix) {
      return 'Set `prefix:` to the ESPHome node name to drive the queue directly';
    }
    const missing = group.members.filter((zone) => zone.valveIndex === null);
    if (missing.length) {
      return `Set \`valve_index\` for: ${missing.map((z) => z.name).join(', ')}`;
    }
    if (!this._hasEsphomeActions()) {
      return 'Queue actions not found — flash the ESPHome `api: actions:` block';
    }
    return null;
  }

  _moreInfo(entityId) {
    if (!entityId) return;
    this.dispatchEvent(
      new CustomEvent('hass-more-info', {
        detail: { entityId },
        bubbles: true,
        composed: true,
      })
    );
  }

  /* ------------------------------ render ------------------------------ */

  render() {
    if (!this._config) return html``;
    if (!this._hass) return html`<ha-card><div class="pad">Loading…</div></ha-card>`;

    const model = this._model();
    if (!model) return html``;

    const unavailable = !model.running && this._config.main && !this._state(this._config.main);

    return html`
      <ha-card class="card">
        <div class="pad">
          ${unavailable ? this._renderOffline() : ''}
          ${this._renderHeader(model)}
          ${this._renderHero(model)}
          ${this._renderGroups(model)}
          ${this._config.showQueue ? this._renderQueue(model) : ''}
          ${this._config.showModes ? this._renderModes(model) : ''}
        </div>
      </ha-card>
    `;
  }

  _renderOffline() {
    return html`
      <div class="offline">
        <ha-icon icon="mdi:lan-disconnect"></ha-icon>
        <span>Controller unavailable</span>
      </div>
    `;
  }

  /**
   * Group launchers — one button per configured group.
   *
   * Disabled while anything is watering: the group script clears the queue
   * first, so starting one mid-cycle would silently discard the run in
   * progress. Making the button inert is clearer than letting it do that.
   */
  _renderGroups(model) {
    const groups = model.groups || [];
    if (!groups.length) return '';

    const busy = model.mainOn || !!model.running;

    return html`
      <section class="groups">
        <div class="queue-head">
          <span class="queue-title">Groups</span>
        </div>
        <div class="group-row">
          ${groups.map((group) => {
            const active = model.activeGroup?.name === group.name;
            const stops = group.zones.filter((v) => this._isOn(v)).length;
            const unavailable = this._groupUnavailableReason(group);
            const reason = unavailable
              ? unavailable
              : busy && !active
                ? 'Stop the current run first'
                : `Water ${group.zones.length} zones in sequence`;

            // Active is always clickable (it stops). Otherwise a group whose
            // prerequisites are missing, or one pressed while something else
            // waters, is inert -- so disable it rather than offering a click
            // that does nothing.
            const disabled = !active && (!!unavailable || busy);

            return html`
              <button
                class="group ${active ? 'is-active' : ''}"
                data-tooltip=${reason}
                aria-label=${`${group.name} — ${reason}`}
                ?disabled=${disabled}
                @click=${() => (active ? this._stop() : this._startGroup(group))}
              >
                <ha-icon icon=${active ? 'mdi:stop' : group.icon}></ha-icon>
                <span class="group-name">${group.name}</span>
                <span class="group-meta">
                  ${active
                    ? 'stop'
                    : stops
                      ? `${stops}/${group.zones.length} on`
                      : `${group.zones.length}`}
                </span>
              </button>
            `;
          })}
        </div>
      </section>
    `;
  }

  _renderHeader(model) {
    const runningLabel = model.running
      ? model.activeGroup
        ? `Group: ${model.activeGroup.name}`
        : model.autoAdvance
          ? 'Cycle running'
          : 'Single zone'
      : model.unmanaged
        ? 'Other zone active'
        : model.mainOn
          ? 'Starting…'
          : 'Idle';

    return html`
      <header class="head">
        <div class="brand">
          <span class="brand-icon ${model.running ? 'is-active' : ''}">
            <ha-icon icon=${this._config.icon}></ha-icon>
          </span>
          <div class="brand-text">
            <span class="title">${this._config.name}</span>
            <span class="subtitle">
              <span class="dot ${model.running ? 'on' : ''}"></span>
              ${runningLabel}
            </span>
          </div>
        </div>

        ${this._config.main
          ? html`
              <button
                class="master ${model.mainOn ? 'is-on' : ''}"
                @click=${this._onMaster}
                aria-pressed=${model.mainOn ? 'true' : 'false'}
                aria-label=${model.mainOn ? 'Stop irrigation' : 'Start irrigation'}
              >
                <ha-icon icon=${model.mainOn ? 'mdi:stop' : 'mdi:play'}></ha-icon>
                <span>${model.mainOn ? 'Stop' : 'Start'}</span>
              </button>
            `
          : ''}
      </header>
    `;
  }

  _renderHero(model) {
    if (model.running) {
      const zone = model.running;
      const progress = zone.total > 0 ? zone.remaining / zone.total : 0;
      const offset = RING_C * (1 - clamp(progress, 0, 1));
      const endsAt = new Date(this._now + zone.remaining * 1000);

      return html`
        <section class="hero">
          <div class="ring-wrap">
            <svg class="ring" viewBox="0 0 120 120" aria-hidden="true">
              <circle class="ring-track" cx="60" cy="60" r=${RING_R}></circle>
              <circle
                class="ring-progress"
                cx="60"
                cy="60"
                r=${RING_R}
                style="stroke-dasharray:${RING_C};stroke-dashoffset:${offset}"
              ></circle>
            </svg>
            <div class="ring-label">
              <span class="countdown">${fmtClock(zone.remaining)}</span>
              <span class="ring-cap">left</span>
            </div>
          </div>

          <div class="hero-info">
            <div class="hero-zone">
              <ha-icon icon=${zone.icon}></ha-icon>
              <span>${zone.name}</span>
              ${model.activeGroup
                ? html`
                    <span class="group-pos" title=${model.activeGroup.name}>
                      ${model.groupPosition}/${model.groupSize}
                    </span>
                  `
                : ''}
            </div>
            <div class="hero-row">
              <span class="muted">${fmtDuration(zone.total)}</span>
              <span class="sep">·</span>
              <span class="muted">ends ${fmtClockTime(endsAt)}</span>
            </div>
            <div class="hero-bar">
              <div class="hero-bar-fill" style="width:${clamp(progress * 100, 0, 100)}%"></div>
            </div>
            <div class="hero-actions">
              <button class="ghost danger" @click=${this._stop}>
                <ha-icon icon="mdi:stop-circle-outline"></ha-icon>
                <span>Stop</span>
              </button>
              ${this._config.skip && this._state(this._config.skip) && model.queue.length
                ? html`
                    <button class="ghost accent" @click=${this._skip}>
                      <ha-icon icon="mdi:skip-next"></ha-icon>
                      <span>Skip</span>
                    </button>
                  `
                : ''}
              ${model.queue.length
                ? html`
                    <span class="queue-summary">
                      <ha-icon icon="mdi:timer-sand"></ha-icon>
                      ${fmtDuration(model.remainingTotal)} total left
                    </span>
                  `
                : ''}
            </div>
          </div>
        </section>
      `;
    }

    // The controller is running something this card doesn't list — say so
    // rather than pretending to be idle.
    if (model.unmanaged) {
      return html`
        <section class="hero idle">
          <div class="idle-icon unmanaged">
            <ha-icon icon="mdi:sprinkler-variant"></ha-icon>
          </div>
          <div class="hero-info">
            <div class="hero-zone">
              <span>Zone not on this card</span>
            </div>
            <div class="hero-row">
              <span class="muted">Active for ${fmtClock(model.mainElapsed)}</span>
            </div>
            <div class="hero-actions">
              <button class="ghost danger" @click=${this._stop}>
                <ha-icon icon="mdi:stop-circle-outline"></ha-icon>
                <span>Stop</span>
              </button>
            </div>
          </div>
        </section>
      `;
    }

    // Idle
    return html`
      <section class="hero idle">
        <div class="idle-icon">
          <ha-icon icon="mdi:water-outline"></ha-icon>
        </div>
        <div class="hero-info">
          <div class="hero-zone">
            <span>${model.mainOn ? 'Starting…' : 'Ready to water'}</span>
          </div>
          <div class="hero-row">
            <span class="muted">
              ${this._numberOfEnabled(model)} zones · ${fmtDuration(model.cycleTotal)} per cycle
            </span>
          </div>
        </div>
      </section>
    `;
  }

  _numberOfEnabled(model) {
    return model.zones.filter((z) => z.enabled).length;
  }

  _renderQueue(model) {
    // 1-based position in the queue, so the list can show "next", "2nd", "3rd"…
    const queueRank = new Map();
    model.queue.forEach((zone, index) => queueRank.set(zone.valve, index + 1));
    // A group run has a real queue too, even though auto-advance is off.
    const showHeader = model.running && (model.autoAdvance || model.activeGroup);

    return html`
      <section class="queue">
        <div class="queue-head">
          <span class="queue-title">
            ${showHeader ? 'Up next' : 'Zones'}
          </span>
          ${showHeader && model.queue.length
            ? html`<span class="queue-count">${model.queue.length} queued</span>`
            : ''}
        </div>

        <ul class="zone-list">
          ${model.zones.map((zone) => this._renderZone(zone, model, queueRank))}
        </ul>
      </section>
    `;
  }

  _renderZone(zone, model, queueRank) {
    const rank = queueRank.get(zone.valve) || 0;
    const isQueued = rank > 0;
    const isDone = model.done.has(zone.valve) && !zone.running;
    // A zone with its enable switch off is "excluded" from a full cycle, but a
    // queued valve runs regardless — and a group run is queue-driven. Striking
    // it through while it's actually running or next would be a lie.
    const isExcluded = !zone.enabled && !isQueued && !zone.running;
    const cls = [
      'zone',
      zone.running ? 'running' : '',
      isDone ? 'done' : '',
      isQueued ? 'queued' : '',
      isExcluded ? 'excluded' : '',
      !zone.available ? 'unavailable' : '',
    ]
      .filter(Boolean)
      .join(' ');

    let status;
    if (zone.running) status = 'running';
    else if (isDone) status = 'done';
    else if (rank === 1) status = 'next';
    else if (rank > 1) status = ordinal(rank);
    else if (isExcluded) status = 'skipped';
    else status = '';

    const statusIcon = zone.running
      ? 'mdi:play'
      : isDone
        ? 'mdi:check'
        : rank === 1
          ? 'mdi:skip-next-outline'
          : rank > 1
            ? 'mdi:clock-outline'
            : isExcluded
              ? 'mdi:minus-circle-outline'
              : 'mdi:circle-outline';

    return html`
      <li class=${cls}>
        <button
          class="zone-main"
          @click=${() => this._onZone(zone)}
          aria-label=${zone.running ? `Stop ${zone.name}` : `Run ${zone.name}`}
        >
          <span class="zone-icon">
            <ha-icon icon=${statusIcon}></ha-icon>
          </span>
          <span class="zone-text">
            <span class="zone-name">${zone.name}</span>
            ${status
              ? html`<span class="zone-status ${rank > 1 ? 'rank' : ''}">${status}</span>`
              : ''}
          </span>
          ${zone.running
            ? html`<span class="zone-live">${fmtClock(zone.remaining)}</span>`
            : ''}
        </button>

        <button
          class="zone-dur"
          @click=${() => this._moreInfo(zone.duration)}
          aria-label="Edit ${zone.name} duration"
        >
          ${zone.available ? fmtDuration(zone.total) : '—'}
        </button>
      </li>
    `;
  }

  _renderModes(model) {
    const chips = [];
    if (this._config.autoAdvance) {
      chips.push(
        this._chip(
          'mdi:skip-next-outline',
          'Auto',
          model.autoAdvance,
          this._config.autoAdvance,
          `Auto-advance: ${model.autoAdvance ? 'on' : 'off'} — water the next zone on its own`
        )
      );
    }
    if (this._config.reverse) {
      chips.push(
        this._chip(
          'mdi:swap-horizontal',
          'Reverse',
          model.reverse,
          this._config.reverse,
          `Reverse order: ${model.reverse ? 'on' : 'off'} — water zones last to first`
        )
      );
    }
    if (this._config.queueEnable) {
      chips.push(
        this._chip(
          'mdi:playlist-play',
          'Queue',
          model.queueEnabled,
          this._config.queueEnable,
          `Queue: ${model.queueEnabled ? 'on' : 'off'} — run queued zones before the cycle`
        )
      );
    }

    const multiplierValue = model.multiplier.toFixed(1);

    return html`
      <footer class="modes">
        <div class="chips">${chips}</div>
        <div class="chips meta">
          ${this._config.multiplier
            ? html`
                <button
                  class="chip value"
                  data-tooltip="Multiplier — scales every zone's run duration"
                  aria-label="Multiplier ${multiplierValue}× — scales every zone's run duration"
                  @click=${() => this._moreInfo(this._config.multiplier)}
                >
                  <ha-icon icon="mdi:percent"></ha-icon>
                  <span>${multiplierValue}×</span>
                </button>
              `
            : ''}
          ${this._config.repeat
            ? html`
                <button
                  class="chip value"
                  data-tooltip="Repeat — extra full passes after the first"
                  aria-label="Repeat ${model.repeat > 0 ? `×${model.repeat + 1} total passes` : 'off'} — extra full passes after the first"
                  @click=${() => this._moreInfo(this._config.repeat)}
                >
                  <ha-icon icon="mdi:repeat"></ha-icon>
                  <span>${model.repeat > 0 ? `×${model.repeat + 1}` : 'off'}</span>
                </button>
              `
            : ''}
        </div>
      </footer>
    `;
  }

  _chip(icon, label, active, entityId, tooltip) {
    return html`
      <button
        class="chip ${active ? 'on' : ''}"
        data-tooltip=${tooltip}
        @click=${() => this._toggle('switch', entityId)}
        aria-pressed=${active ? 'true' : 'false'}
        aria-label=${tooltip}
      >
        <ha-icon icon=${icon}></ha-icon>
        <span>${label}</span>
      </button>
    `;
  }

  /* ------------------------------- styles ----------------------------- */

  static styles = css`
    :host {
      display: block;
      container-type: inline-size;
    }

    ha-card.card {
      overflow: hidden;
    }

    .pad {
      padding: 16px;
      display: flex;
      flex-direction: column;
      gap: 14px;
    }

    .offline {
      display: flex;
      align-items: center;
      gap: 8px;
      padding: 8px 10px;
      border-radius: 10px;
      color: var(--error-color, #db4437);
      background: color-mix(in srgb, var(--error-color, #db4437) 12%, transparent);
      font-size: 13px;
      font-weight: 500;
    }

    /* ------------------------------ header ----------------------------- */

    .head {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
    }

    .brand {
      display: flex;
      align-items: center;
      gap: 10px;
      min-width: 0;
    }

    .brand-icon {
      display: grid;
      place-items: center;
      width: 38px;
      height: 38px;
      border-radius: 12px;
      color: var(--primary-color);
      background: color-mix(in srgb, var(--primary-color) 14%, transparent);
      transition: color 0.3s, background 0.3s, box-shadow 0.3s;
      flex: none;
    }

    .brand-icon.is-active {
      color: var(--primary-background-color);
      background: var(--primary-color);
      box-shadow: 0 0 0 0 color-mix(in srgb, var(--primary-color) 55%, transparent);
      animation: pulse 2.2s ease-out infinite;
    }

    @keyframes pulse {
      0% {
        box-shadow: 0 0 0 0 color-mix(in srgb, var(--primary-color) 45%, transparent);
      }
      70% {
        box-shadow: 0 0 0 10px transparent;
      }
      100% {
        box-shadow: 0 0 0 0 transparent;
      }
    }

    .brand-text {
      display: flex;
      flex-direction: column;
      min-width: 0;
    }

    .title {
      font-size: 15px;
      font-weight: 600;
      letter-spacing: -0.01em;
      color: var(--primary-text-color);
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }

    .subtitle {
      display: flex;
      align-items: center;
      gap: 6px;
      font-size: 12px;
      color: var(--secondary-text-color);
    }

    .dot {
      width: 6px;
      height: 6px;
      border-radius: 50%;
      background: var(--disabled-text-color, #9e9e9e);
      flex: none;
    }

    .dot.on {
      background: var(--success-color, #43a047);
      box-shadow: 0 0 0 3px color-mix(in srgb, var(--success-color, #43a047) 20%, transparent);
    }

    .master {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      padding: 8px 14px 8px 11px;
      border: none;
      border-radius: 999px;
      font: inherit;
      font-size: 13px;
      font-weight: 600;
      cursor: pointer;
      color: var(--primary-color);
      background: color-mix(in srgb, var(--primary-color) 12%, transparent);
      transition: background 0.2s, color 0.2s, transform 0.1s;
      flex: none;
    }

    .master.is-on {
      color: var(--primary-background-color);
      background: var(--primary-color);
    }

    .master:active {
      transform: scale(0.96);
    }

    .master ha-icon {
      --mdc-icon-size: 18px;
    }

    /* ------------------------------- hero ------------------------------ */

    .hero {
      display: flex;
      align-items: center;
      gap: 16px;
      padding: 14px;
      border-radius: 16px;
      background: linear-gradient(
        135deg,
        color-mix(in srgb, var(--primary-color) 10%, transparent),
        color-mix(in srgb, var(--primary-color) 3%, transparent)
      );
      border: 1px solid color-mix(in srgb, var(--primary-color) 12%, transparent);
    }

    .hero.idle {
      background: color-mix(in srgb, var(--secondary-text-color) 6%, transparent);
      border-color: color-mix(in srgb, var(--secondary-text-color) 10%, transparent);
    }

    .ring-wrap {
      position: relative;
      width: 104px;
      height: 104px;
      flex: none;
    }

    .ring {
      width: 100%;
      height: 100%;
      transform: rotate(-90deg);
    }

    .ring-track {
      fill: none;
      stroke: color-mix(in srgb, var(--primary-color) 16%, transparent);
      stroke-width: 7;
    }

    .ring-progress {
      fill: none;
      stroke: var(--primary-color);
      stroke-width: 7;
      stroke-linecap: round;
      transition: stroke-dashoffset 0.7s linear;
      filter: drop-shadow(0 0 5px color-mix(in srgb, var(--primary-color) 45%, transparent));
    }

    .ring-label {
      position: absolute;
      inset: 0;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      gap: 1px;
    }

    .countdown {
      font-size: 24px;
      font-weight: 700;
      letter-spacing: -0.02em;
      font-variant-numeric: tabular-nums;
      color: var(--primary-text-color);
      line-height: 1;
    }

    .ring-cap {
      font-size: 10px;
      text-transform: uppercase;
      letter-spacing: 0.08em;
      color: var(--secondary-text-color);
    }

    .idle-icon {
      display: grid;
      place-items: center;
      width: 104px;
      height: 104px;
      border-radius: 50%;
      flex: none;
      color: color-mix(in srgb, var(--secondary-text-color) 65%, transparent);
      background: color-mix(in srgb, var(--secondary-text-color) 8%, transparent);
      border: 2px dashed color-mix(in srgb, var(--secondary-text-color) 22%, transparent);
    }

    .idle-icon ha-icon {
      --mdc-icon-size: 40px;
    }

    /* Running a valve this card doesn't manage: solid, not dashed, so it
       reads as "something is happening" rather than "waiting". */
    .idle-icon.unmanaged {
      border-style: solid;
      color: var(--primary-color);
      background: color-mix(in srgb, var(--primary-color) 12%, transparent);
      border-color: color-mix(in srgb, var(--primary-color) 22%, transparent);
    }

    .hero-info {
      display: flex;
      flex-direction: column;
      gap: 7px;
      min-width: 0;
      flex: 1;
    }

    .hero-zone {
      display: flex;
      align-items: center;
      gap: 7px;
      font-size: 16px;
      font-weight: 600;
      color: var(--primary-text-color);
      min-width: 0;
    }

    .hero-zone ha-icon {
      --mdc-icon-size: 18px;
      color: var(--primary-color);
      flex: none;
    }

    .hero-zone span {
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }

    .hero-row {
      display: flex;
      align-items: center;
      gap: 6px;
      font-size: 12px;
      flex-wrap: wrap;
    }

    .muted {
      color: var(--secondary-text-color);
    }

    .sep {
      color: var(--disabled-text-color, #9e9e9e);
    }

    .hero-bar {
      height: 4px;
      border-radius: 999px;
      overflow: hidden;
      background: color-mix(in srgb, var(--primary-color) 15%, transparent);
    }

    .hero-bar-fill {
      height: 100%;
      border-radius: 999px;
      background: var(--primary-color);
      transition: width 0.7s linear;
    }

    .hero-actions {
      display: flex;
      align-items: center;
      gap: 10px;
      flex-wrap: wrap;
    }

    .ghost {
      display: inline-flex;
      align-items: center;
      gap: 5px;
      padding: 5px 11px 5px 8px;
      border: none;
      border-radius: 999px;
      font: inherit;
      font-size: 12px;
      font-weight: 600;
      cursor: pointer;
      color: var(--secondary-text-color);
      background: color-mix(in srgb, var(--secondary-text-color) 10%, transparent);
    }

    .ghost.danger {
      color: var(--error-color, #db4437);
      background: color-mix(in srgb, var(--error-color, #db4437) 12%, transparent);
    }

    .ghost.accent {
      color: var(--primary-color);
      background: color-mix(in srgb, var(--primary-color) 14%, transparent);
    }

    .ghost ha-icon {
      --mdc-icon-size: 16px;
    }

    .queue-summary {
      display: inline-flex;
      align-items: center;
      gap: 5px;
      font-size: 12px;
      color: var(--secondary-text-color);
    }

    .queue-summary ha-icon {
      --mdc-icon-size: 14px;
    }

    /* ------------------------------ queue ------------------------------ */

    .queue {
      display: flex;
      flex-direction: column;
      gap: 6px;
    }

    .queue-head {
      display: flex;
      align-items: baseline;
      justify-content: space-between;
      padding: 0 2px;
    }

    .queue-title {
      font-size: 11px;
      font-weight: 600;
      text-transform: uppercase;
      letter-spacing: 0.09em;
      color: var(--secondary-text-color);
    }

    .queue-count {
      font-size: 11px;
      color: var(--secondary-text-color);
    }

    .zone-list {
      list-style: none;
      margin: 0;
      padding: 0;
      display: flex;
      flex-direction: column;
      gap: 2px;
    }

    .zone {
      display: flex;
      align-items: center;
      gap: 4px;
      border-radius: 11px;
      transition: background 0.25s;
    }

    .zone.running {
      background: color-mix(in srgb, var(--primary-color) 12%, transparent);
    }

    .zone-main {
      display: flex;
      align-items: center;
      gap: 10px;
      flex: 1;
      min-width: 0;
      padding: 8px 6px 8px 10px;
      border: none;
      background: none;
      font: inherit;
      text-align: left;
      cursor: pointer;
      color: inherit;
      border-radius: 11px;
    }

    .zone-main:focus-visible,
    .zone-dur:focus-visible,
    .chip:focus-visible,
    .master:focus-visible,
    .ghost:focus-visible {
      outline: 2px solid var(--primary-color);
      outline-offset: 2px;
    }

    .zone-icon {
      display: grid;
      place-items: center;
      width: 24px;
      height: 24px;
      border-radius: 8px;
      flex: none;
      color: var(--secondary-text-color);
      background: color-mix(in srgb, var(--secondary-text-color) 10%, transparent);
    }

    .zone-icon ha-icon {
      --mdc-icon-size: 15px;
    }

    .zone-text {
      display: flex;
      align-items: baseline;
      gap: 7px;
      min-width: 0;
      flex: 1;
    }

    .zone-name {
      font-size: 13.5px;
      font-weight: 500;
      color: var(--primary-text-color);
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }

    .zone-status {
      font-size: 10px;
      font-weight: 600;
      text-transform: uppercase;
      letter-spacing: 0.06em;
      color: var(--secondary-text-color);
      flex: none;
    }

    /* Queue position badge: a muted pill so "2nd"/"3rd" reads as an order. */
    .zone-status.rank {
      padding: 1px 5px;
      border-radius: 5px;
      font-size: 10px;
      font-variant-numeric: tabular-nums;
      text-transform: none;
      letter-spacing: 0;
      color: var(--secondary-text-color);
      background: color-mix(in srgb, var(--secondary-text-color) 13%, transparent);
    }

    .zone-live {
      font-size: 13px;
      font-weight: 700;
      font-variant-numeric: tabular-nums;
      color: var(--primary-color);
      flex: none;
      padding-right: 4px;
    }

    .zone-dur {
      flex: none;
      padding: 5px 9px;
      margin-right: 6px;
      border: none;
      border-radius: 8px;
      font: inherit;
      font-size: 12px;
      font-variant-numeric: tabular-nums;
      cursor: pointer;
      color: var(--secondary-text-color);
      background: color-mix(in srgb, var(--secondary-text-color) 8%, transparent);
      transition: background 0.2s, color 0.2s;
    }

    .zone-dur:hover {
      color: var(--primary-text-color);
      background: color-mix(in srgb, var(--secondary-text-color) 16%, transparent);
    }

    /* states */
    .zone.running .zone-icon {
      color: var(--primary-color);
      background: color-mix(in srgb, var(--primary-color) 18%, transparent);
    }

    .zone.running .zone-name {
      font-weight: 650;
      color: var(--primary-color);
    }

    .zone.running .zone-status {
      color: var(--primary-color);
    }

    .zone.done .zone-name,
    .zone.done .zone-dur {
      color: var(--disabled-text-color, #9e9e9e);
    }

    .zone.done .zone-icon {
      color: var(--success-color, #43a047);
      background: color-mix(in srgb, var(--success-color, #43a047) 14%, transparent);
    }

    .zone.queued .zone-icon {
      color: var(--primary-color);
    }

    .zone.excluded {
      opacity: 0.55;
    }

    .zone.excluded .zone-name {
      text-decoration: line-through;
      text-decoration-thickness: 1px;
    }

    .zone.unavailable {
      opacity: 0.4;
      pointer-events: none;
    }

    /* ------------------------------ groups ----------------------------- */

    .groups {
      display: flex;
      flex-direction: column;
      gap: 6px;
    }

    .group-row {
      display: flex;
      flex-wrap: wrap;
      gap: 6px;
    }

    .group {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      padding: 7px 11px 7px 9px;
      border: 1px solid color-mix(in srgb, var(--primary-color) 22%, transparent);
      border-radius: 10px;
      font: inherit;
      font-size: 12.5px;
      font-weight: 600;
      cursor: pointer;
      color: var(--primary-color);
      background: color-mix(in srgb, var(--primary-color) 8%, transparent);
      transition: background 0.2s, border-color 0.2s, opacity 0.2s;
      position: relative;
    }

    .group:hover:not(:disabled) {
      background: color-mix(in srgb, var(--primary-color) 16%, transparent);
    }

    .group:focus-visible {
      outline: 2px solid var(--primary-color);
      outline-offset: 2px;
    }

    .group ha-icon {
      --mdc-icon-size: 15px;
      flex: none;
    }

    .group-name {
      white-space: nowrap;
    }

    .group-meta {
      padding: 1px 6px;
      border-radius: 6px;
      font-size: 10.5px;
      font-variant-numeric: tabular-nums;
      font-weight: 600;
      color: var(--secondary-text-color);
      background: color-mix(in srgb, var(--secondary-text-color) 12%, transparent);
    }

    /* Running this group: make it the obvious way to stop. */
    .group.is-active {
      color: var(--error-color, #db4437);
      border-color: color-mix(in srgb, var(--error-color, #db4437) 30%, transparent);
      background: color-mix(in srgb, var(--error-color, #db4437) 12%, transparent);
    }

    .group:disabled {
      cursor: not-allowed;
      opacity: 0.45;
      border-color: var(--divider-color, rgba(0, 0, 0, 0.12));
      color: var(--secondary-text-color);
      background: color-mix(in srgb, var(--secondary-text-color) 7%, transparent);
    }

    /* Reuse the chip tooltip, anchored above the button. */
    .group::after {
      content: attr(data-tooltip);
      position: absolute;
      bottom: calc(100% + 8px);
      left: 0;
      z-index: 10;
      width: max-content;
      max-width: 210px;
      white-space: normal;
      text-align: left;
      padding: 6px 9px;
      border-radius: 8px;
      font-size: 11px;
      font-weight: 500;
      line-height: 1.35;
      color: var(--primary-text-color);
      background: color-mix(
        in srgb,
        var(--card-background-color, #fff) 80%,
        var(--primary-text-color)
      );
      border: 1px solid var(--divider-color, rgba(0, 0, 0, 0.12));
      box-shadow: 0 4px 12px rgba(0, 0, 0, 0.45);
      opacity: 0;
      transform: translateY(2px);
      pointer-events: none;
      transition: opacity 0.12s ease, transform 0.12s ease;
    }

    .group:hover::after,
    .group:focus-visible::after {
      opacity: 1;
      transform: translateY(0);
    }

    @media (hover: none) {
      .group::after {
        display: none;
      }
    }

    /* Position pill in the hero, e.g. "1/2" during a group run. */
    .group-pos {
      margin-left: auto;
      padding: 1px 6px;
      border-radius: 6px;
      font-size: 10.5px;
      font-weight: 700;
      font-variant-numeric: tabular-nums;
      color: var(--primary-color);
      background: color-mix(in srgb, var(--primary-color) 14%, transparent);
      flex: none;
    }

    /* ------------------------------ modes ------------------------------ */

    .modes {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
      flex-wrap: wrap;
      border-top: 1px solid var(--divider-color, rgba(0, 0, 0, 0.08));
      margin-top: 2px;
      padding-top: 12px;
    }

    .chips {
      display: flex;
      align-items: center;
      gap: 6px;
      flex-wrap: wrap;
    }

    .chip {
      display: inline-flex;
      align-items: center;
      gap: 5px;
      padding: 5px 10px 5px 7px;
      border: none;
      border-radius: 999px;
      font: inherit;
      font-size: 11.5px;
      font-weight: 600;
      cursor: pointer;
      color: var(--secondary-text-color);
      background: color-mix(in srgb, var(--secondary-text-color) 9%, transparent);
      transition: background 0.2s, color 0.2s;
      white-space: nowrap;
      /* Tooltip positioning context. */
      position: relative;
    }

    /* ---- tooltips ----
     * Sits above the chip so it stays inside the card, which clips overflow.
     * Anchored to grow inward (left group to the right, right group to the
     * left) so a bubble near a card edge can never be cut off.
     */
    .chip::after {
      content: attr(data-tooltip);
      position: absolute;
      bottom: calc(100% + 8px);
      left: 0;
      z-index: 10;

      /* max-content so it wraps only when genuinely long, and grows away
         from the anchored edge. */
      width: max-content;
      max-width: 210px;
      white-space: normal;
      text-align: left;

      padding: 6px 9px;
      border-radius: 8px;
      font-size: 11px;
      font-weight: 500;
      line-height: 1.35;
      letter-spacing: 0;
      text-transform: none;

      color: var(--primary-text-color);
      /* Elevate against the card: --card-background-color alone matches the
         card surface, leaving only a border to read the bubble by. */
      background: color-mix(
        in srgb,
        var(--card-background-color, #fff) 80%,
        var(--primary-text-color)
      );
      border: 1px solid var(--divider-color, rgba(0, 0, 0, 0.12));
      box-shadow: 0 4px 12px rgba(0, 0, 0, 0.45);

      opacity: 0;
      transform: translateY(2px);
      pointer-events: none;
      transition: opacity 0.12s ease, transform 0.12s ease;
    }

    /* The right-hand group grows leftwards so it can't overflow the card. */
    .chips.meta > .chip::after {
      left: auto;
      right: 0;
      text-align: right;
    }

    .chip:hover::after,
    .chip:focus-visible::after {
      opacity: 1;
      transform: translateY(0);
    }

    /* Tooltips are a mouse/keyboard affordance; on touch they'd stick after a
       tap, so rely on the aria-label there instead. */
    @media (hover: none) {
      .chip::after {
        display: none;
      }
    }

    @media (prefers-reduced-motion: reduce) {
      .chip::after {
        transition: none;
      }
    }

    .chip ha-icon {
      --mdc-icon-size: 14px;
    }

    .chip.on {
      color: var(--primary-color);
      background: color-mix(in srgb, var(--primary-color) 15%, transparent);
    }

    .chip.value {
      cursor: pointer;
      color: var(--primary-text-color);
      background: color-mix(in srgb, var(--secondary-text-color) 7%, transparent);
      font-variant-numeric: tabular-nums;
    }

    /* ---------------------------- reduced motion ----------------------- */

    @media (prefers-reduced-motion: reduce) {
      .brand-icon.is-active {
        animation: none;
      }
      .ring-progress,
      .hero-bar-fill {
        transition: none;
      }
    }

    /* ------------------------------ narrow ----------------------------- */

    @container (max-width: 320px) {
      .hero {
        flex-direction: column;
        align-items: flex-start;
      }
    }
  `;
}

customElements.define('irrigation-tile-card', IrrigationTileCard);

window.customCards = window.customCards || [];
window.customCards.push({
  type: 'irrigation-tile-card',
  name: 'Irrigation Tile',
  description:
    'Single-tile ESPHome sprinkler controller: running zone, countdown, queue and per-zone durations.',
  preview: true,
  documentationURL: 'https://esphome.io/components/sprinkler/',
});
