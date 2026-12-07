import * as MDI from '@mdi/js';
import '../src/irrigation-tile-card.js';

/* ---- stand-in for Home Assistant's <ha-icon> ------------------------- */
function iconPath(icon) {
  if (!icon) return '';
  const name = icon.replace(/^mdi:/, '');
  const key = 'mdi' + name.split(/[-_]/).map((p) => p.charAt(0).toUpperCase() + p.slice(1)).join('');
  return MDI[key] || MDI.mdiCircleSmall || '';
}

class HaIcon extends HTMLElement {
  static get observedAttributes() {
    return ['icon'];
  }
  connectedCallback() {
    this._render();
  }
  attributeChangedCallback() {
    this._render();
  }
  _render() {
    if (!this.isConnected) return;
    const size = (getComputedStyle(this).getPropertyValue('--mdc-icon-size') || '24px').trim();
    this.innerHTML = `<svg viewBox="0 0 24 24" style="width:${size};height:${size};fill:currentColor;display:block"><path d="${iconPath(this.getAttribute('icon'))}"></path></svg>`;
  }
}
customElements.define('ha-icon', HaIcon);

/* ---- stand-in for Home Assistant's <ha-card> -------------------------
 * <ha-card> is rendered inside the card's shadow root, so page-level CSS
 * cannot style it. Registering a real element keeps the preview faithful.
 * -------------------------------------------------------------------- */
class HaCard extends HTMLElement {
  connectedCallback() {
    if (this.shadowRoot) return;
    const root = this.attachShadow({ mode: 'open' });
    root.innerHTML = `
      <style>
        :host {
          display: block;
          background: var(--card-background-color, #1c1c1c);
          border-radius: var(--ha-card-border-radius, 12px);
          box-shadow: var(--ha-card-box-shadow, 0 2px 4px rgba(0, 0, 0, 0.2));
          overflow: hidden;
        }
      </style>
      <slot></slot>
    `;
  }
}
if (!customElements.get('ha-card')) customElements.define('ha-card', HaCard);

/* ---- zones (order matches the ESPHome sprinkler `valves:` list) ------ */
const ZONES = [
  {
    name: 'Front Garden / West Side',
    icon: 'mdi:flower-tulip',
    valve: 'switch.outside_waternator_5000_front_garden_west_side',
    duration: 'number.outside_waternator_5000_front_garden_west_side_run_duration',
    enabled: 'switch.outside_waternator_5000_enable_front_garden_west_side',
    on: true,
  },
  {
    name: 'Front Lawn',
    icon: 'mdi:grass',
    valve: 'switch.waternator_5000_front_lawn',
    duration: 'number.waternator_5000_front_lawn_run_duration',
    enabled: 'switch.waternator_5000_enable_front_lawn',
    on: true,
  },
  {
    name: 'Unknown 2',
    icon: 'mdi:sprinkler',
    valve: 'switch.outside_waternator_5000_unknown_2',
    duration: 'number.outside_waternator_5000_unknown_2_run_duration',
    enabled: 'switch.outside_waternator_5000_enable_unknown_2',
    on: false,
  },
  {
    name: 'Back Garden',
    icon: 'mdi:flower',
    valve: 'switch.waternator_5000_back_garden',
    duration: 'number.waternator_5000_back_garden_run_duration',
    enabled: 'switch.waternator_5000_enable_back_garden',
    on: true,
  },
  {
    name: 'Deck Misters',
    icon: 'mdi:sprinkler-fire',
    valve: 'switch.waternator_5000_deck_misters',
    duration: 'number.waternator_5000_deck_misters_run_duration',
    enabled: 'switch.waternator_5000_enable_deck_misters',
    on: true,
  },
  {
    name: 'Unknown 4',
    icon: 'mdi:sprinkler',
    valve: 'switch.outside_waternator_5000_unknown_4',
    duration: 'number.outside_waternator_5000_unknown_4_run_duration',
    enabled: 'switch.outside_waternator_5000_enable_unknown_4',
    on: false,
  },
  {
    name: 'Unknown 5',
    icon: 'mdi:sprinkler',
    valve: 'switch.outside_waternator_5000_unknown_5',
    duration: 'number.outside_waternator_5000_unknown_5_run_duration',
    enabled: 'switch.outside_waternator_5000_enable_unknown_5',
    on: false,
  },
];

/* ---- mock hass ------------------------------------------------------- */
function makeHass({ running = null, autoAdvance = false, elapsed = 0, durations = 900, gardensRunning = false }) {
  const calls = [];
  const now = Date.now();
  const st = {};
  const put = (id, state, attributes = {}, changedAt = now) => {
    st[id] = {
      entity_id: id,
      state,
      attributes,
      last_changed: new Date(changedAt).toISOString(),
      last_updated: new Date(changedAt).toISOString(),
    };
  };

  put('switch.waternator_5000_irrigation', running ? 'on' : 'off', { friendly_name: 'Irrigation' }, now - elapsed * 1000);
  put('switch.waternator_5000_irrigation_auto_advance', autoAdvance ? 'on' : 'off', {});
  put('switch.waternator_5000_irrigation_reverse', 'off', {});
  put('switch.waternator_5000_irrigation_queue_enable', 'off', {});
  put('number.waternator_5000_irrigation_multiplier', '1.0', { min: 0, max: 10, step: 0.1 });
  put('number.waternator_5000_irrigation_repeat', '0', { min: 0, max: 10, step: 1 });
  put('button.waternator_5000_skip_zone', String(now / 1000), { device_class: 'restart' });
  put('input_boolean.gardens_running', gardensRunning ? 'on' : 'off', {});

  for (const z of ZONES) {
    const isRunning = running && z.valve === `switch.${running}`;
    put(z.valve, isRunning ? 'on' : 'off', { friendly_name: z.name, icon: z.icon }, now - (isRunning ? elapsed * 1000 : 0));
    put(z.duration, String(durations), { unit_of_measurement: 's', min: 1, max: 86400 });
    put(z.enabled, z.on ? 'on' : 'off', {});
  }
  return {
    states: st,
    callService: (...args) => calls.push(args),
    config: {},
    callWS: async () => [],
    // Populated so the card can detect the ESPHome queue actions. ESPHome
    // exposes them as esphome.<node_name>_<action>.
    services: {
      esphome: {
        waternator_5000_clear_queue: {},
        waternator_5000_queue_zone: { fields: { valve: {} } },
        waternator_5000_start_queue: {},
        waternator_5000_start_zone: { fields: { valve: {} } },
        waternator_5000_next_zone: {},
        waternator_5000_previous_zone: {},
        waternator_5000_stop_all: {},
      },
    },
  };
}

const CONFIG = {
  type: 'custom:irrigation-tile-card',
  name: 'Irrigation',
  main: 'switch.waternator_5000_irrigation',
  auto_advance: 'switch.waternator_5000_irrigation_auto_advance',
  reverse: 'switch.waternator_5000_irrigation_reverse',
  queue_enable: 'switch.waternator_5000_irrigation_queue_enable',
  multiplier: 'number.waternator_5000_irrigation_multiplier',
  repeat: 'number.waternator_5000_irrigation_repeat',
  // ESPHome device name, needed for the direct-queue group path.
  prefix: 'waternator_5000',
  skip: 'button.waternator_5000_skip_zone',
  // The Gardens group from examples/ha-zone-groups.yaml.
  groups: [
    {
      name: 'Gardens',
      icon: 'mdi:flower',
      zones: ['switch.outside_waternator_5000_front_garden_west_side', 'switch.waternator_5000_back_garden'],
      script: 'script.water_gardens',
      running: 'input_boolean.gardens_running',
    },
  ],
  zones: ZONES.map(({ name, icon, valve, duration, enabled }) => ({ name, icon, valve, duration, enabled })),
};

/* ---- scenes ---------------------------------------------------------- */
// Read from the hash first: some remote-workspace proxies rewrite query
// strings, which would otherwise mangle `?scene=`. Decode first, because the
// same proxies may percent-encode the separators.
function readParams() {
  const raw = location.hash.slice(1) || location.search.slice(1);
  let decoded = raw;
  try {
    decoded = decodeURIComponent(raw);
  } catch {
    /* leave as-is */
  }
  return new URLSearchParams(decoded);
}
const params = readParams();
const scene = params.get('scene') || 'cycle';
document.documentElement.dataset.theme = params.get('theme') || 'dark';

const card = document.createElement('irrigation-tile-card');
card.setConfig(CONFIG);

// A direct-queue config: no `script:`, so the card drives the ESPHome actions.
const NO_SCRIPT = {
  ...CONFIG,
  groups: [{ name: 'Gardens', icon: 'mdi:flower', zones: CONFIG.groups[0].zones }],
};

if (scene === 'queue-missing-actions') {
  // Flash not done: the ESPHome actions don't exist yet.
  card.setConfig(NO_SCRIPT);
  const h = makeHass({});
  h.services = {};
  card.hass = h;
} else if (scene === 'idle') {
  card.hass = makeHass({});
} else if (scene === 'single') {
  // A zone that is NOT a group member, so this is unambiguously a single-zone
  // run rather than a group inferred from membership.
  card.hass = makeHass({ running: 'waternator_5000_front_lawn', autoAdvance: false, elapsed: 252, durations: 900 });
} else if (scene === 'unmanaged') {
  // The controller is running Deck Misters, which this card's config omits.
  card.hass = makeHass({ running: 'waternator_5000_deck_misters', autoAdvance: true, elapsed: 640, durations: 900 });
  // Drop Deck Misters from the card's zone list, as the real config does.
  card.setConfig({ ...CONFIG, zones: CONFIG.zones.filter((z) => !z.valve.includes('deck_misters')) });
} else if (scene === 'group') {
  // Group run, first member active. start_from_queue forces auto-advance OFF,
  // so the declared `running` helper is what identifies it.
  card.hass = makeHass({
    running: 'outside_waternator_5000_front_garden_west_side',
    autoAdvance: false,
    elapsed: 300,
    durations: 900,
    gardensRunning: true,
  });
} else if (scene === 'group-last') {
  // Last member of the group — nothing left to queue.
  card.hass = makeHass({
    running: 'waternator_5000_back_garden',
    autoAdvance: false,
    elapsed: 252,
    durations: 900,
    gardensRunning: true,
  });
} else if (scene === 'inferred') {
  // No `running` helper: the card falls back to inferring a group from
  // "auto-advance off + valve is a member". Documented limitation.
  card.hass = makeHass({
    running: 'waternator_5000_back_garden',
    autoAdvance: false,
    elapsed: 252,
    durations: 900,
    gardensRunning: false,
  });
} else if (scene === 'group-idle') {
  card.hass = makeHass({});
} else {
  // Mid-cycle: the first zone has already finished, the second is running.
  card.hass = makeHass({ running: 'outside_waternator_5000_front_garden_west_side', autoAdvance: true, elapsed: 900, durations: 900 });
  setTimeout(() => {
    card.hass = makeHass({ running: 'waternator_5000_front_lawn', autoAdvance: true, elapsed: 300, durations: 900 });
  }, 30);
}

document.getElementById('stage').appendChild(card);
