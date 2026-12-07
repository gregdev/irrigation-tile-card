# Irrigation Tile Card

[![GitHub release](https://img.shields.io/github/v/release/gregdev/irrigation-tile-card?sort=semver)](https://github.com/gregdev/irrigation-tile-card/releases)
[![HACS Custom](https://img.shields.io/badge/HACS-Custom-41BDF5.svg)](https://github.com/hacs/integration)
[![Build](https://github.com/gregdev/irrigation-tile-card/actions/workflows/build.yml/badge.svg)](https://github.com/gregdev/irrigation-tile-card/actions/workflows/build.yml)
[![License](https://img.shields.io/github/license/gregdev/irrigation-tile-card)](LICENSE)

A single-tile Lovelace card for an **ESPHome `sprinkler` controller** — running zone,
countdown, queue and per-zone durations in one card.

<p align="center">
  <img src="docs/preview-dark.png" alt="Irrigation Tile Card" width="380">
</p>

## Why this exists

The ESPHome `sprinkler` component deliberately exposes only primitives to Home Assistant: a
switch, an enable switch and a run-duration number per valve, plus the controller switches. It
does **not** expose "current zone", "time remaining" or "queue" as entities — so a stock
`entities` or `glance` card can't show what's actually running.

This card derives all three, using exactly the rules the firmware uses.

| Value | Derivation |
| --- | --- |
| Running zone | whichever valve switch is currently `on` |
| Time left | `run_duration × multiplier − (now − valve.last_changed)` |
| Queue | enabled valves **after** the running one, in configuration order |
| Queue only exists when | `auto-advance` is `on` — turning a single valve on switches auto-advance **off** in firmware, which is exactly how a single-zone run is distinguished from a full cycle |
| Cycle order | the order of `zones:` in the card config — match your ESPHome `valves:` list |
| `reverse` | flips that order, like the firmware does |

## Features

- **Running zone** with a draining countdown ring and an "ends at HH:MM" estimate
- **Time left** for the current zone *and* for the remainder of the cycle
- **The queue** — `done` / `running` / `next` / `2nd` / `3rd` / `skipped` states, in cycle order
- **Per-zone durations**, tappable to open Home Assistant's own duration editor
- **Mode switches** — auto-advance, reverse, queue — plus the multiplier and repeat values
- **Skip** to end the current zone early and jump to the next one *(optional, see below)*
- Respects HA theming, dark and light, down to 300 px wide
- No CDN — Lit is bundled in, so it works fully offline

## Install

### HACS (recommended)

1. Open **HACS → Frontend**
2. Click the **⋮** menu → **Custom repositories**
3. Paste `https://github.com/gregdev/irrigation-tile-card` and pick **Dashboard** as the category
4. Find **Irrigation Tile Card** in HACS, select **Download**
5. Reload the browser when prompted (Ctrl/Cmd + Shift + R)

HACS registers the resource automatically, and will notify you when a new release is published.

[![Open your Home Assistant instance and add this repository to HACS.](https://my.home-assistant.io/badges/hacs_repository.svg)](https://my.home-assistant.io/redirect/hacs_repository/?owner=gregdev&repository=irrigation-tile-card&category=plugin)

### Manual

Copy `dist/irrigation-tile-card.js` to your Home Assistant `config/www/` folder, then add the
resource in **Settings → Dashboards → ⋮ → Resources**:

| Field | Value |
| --- | --- |
| URL | `/local/irrigation-tile-card.js` |
| Resource type | `JavaScript module` |

## Configure

Add a **Manual** card to a view:

```yaml
type: custom:irrigation-tile-card
name: Irrigation
icon: mdi:sprinkler-variant

# Controller switches and numbers (all optional except `main` if you want Start/Stop)
main: switch.my_controller_irrigation
auto_advance: switch.my_controller_irrigation_auto_advance
reverse: switch.my_controller_irrigation_reverse
queue_enable: switch.my_controller_irrigation_queue_enable
multiplier: number.my_controller_irrigation_multiplier
repeat: number.my_controller_irrigation_repeat
skip: button.my_controller_skip_zone        # optional, enables Skip

zones:
  - name: Front Lawn
    icon: mdi:grass
    valve: switch.my_controller_front_lawn
    enabled: switch.my_controller_enable_front_lawn
    duration: number.my_controller_front_lawn_run_duration

  - name: Back Garden
    icon: mdi:flower
    valve: switch.my_controller_back_garden
    enabled: switch.my_controller_enable_back_garden
    duration: number.my_controller_back_garden_run_duration
```

A full, real-world configuration is in
[`examples/waternator-5000.yaml`](examples/waternator-5000.yaml) (a LilyGO T-Relay-8 with seven
valves).

### Top-level options

| Key | Default | Notes |
| --- | --- | --- |
| `name` | `Irrigation` | Card title |
| `icon` | `mdi:sprinkler-variant` | Header icon |
| `show_queue` | `true` | Set `false` to hide the zone list |
| `show_modes` | `true` | Set `false` to hide the footer chips |
| `main` | — | The `main_switch`. Drives Start/Stop and the "is a cycle running" state |
| `auto_advance` | — | Required for queue tracking |
| `reverse` | — | Flipped cycle order |
| `queue_enable` | — | Shown as a chip |
| `multiplier` | — | Shown as a chip, and applied to durations |
| `repeat` | — | Shown as a chip, and included in total time |
| `skip` | — | A button entity that triggers `sprinkler.next_valve` |
| `prefix` | — | ESPHome node name; required for `groups` without a script |
| `groups` | `[]` | Optional list of sequential zone groups — see [Zone groups](#zone-groups) |

### Zone options

| Key | Required | Notes |
| --- | --- | --- |
| `valve` | ✅ | The valve switch created by the sprinkler component |
| `name` | | Defaults to the entity id, prettified |
| `icon` | | Defaults to `mdi:water` |
| `enabled` | | The `Enable …` switch. If omitted, the zone always counts as enabled |
| `duration` | | Defaults to the valve id with `switch.` → `number.` and `_run_duration` appended — which matches the naming the component generates |

`duration` respects `unit_of_measurement`, so a number configured in minutes
(`unit_of_measurement: min`) works without changes.

## Skip (optional, needs a small ESPHome change)

Ending a zone early has to happen on the device. Turning the valve switch **off** calls
`sprinkler.shutdown` and kills the whole cycle; turning the *next* valve **on** disables
auto-advance and runs it alone. Neither is a skip. The controller's own `next_valve` action is
the right primitive, but ESPHome only exposes it as a button or API action.

Apply [`examples/esphome-actions.yaml`](examples/esphome-actions.yaml) and flash:

```yaml
sprinkler:
  - id: irrigation_ctrlr
    # ... existing configuration ...
    next_prev_ignore_disabled: true   # Skip lands on the next ENABLED zone

button:
  - platform: template
    name: Irrigation Skip Zone
    icon: mdi:skip-next
    on_press:
      - sprinkler.next_valve: irrigation_ctrlr
```

Then set `skip: button.<device>_irrigation_skip_zone`. Until that entity exists the card hides
the button, so adding the config line early is harmless.

## Running a specific sequence of zones (optional)

A full cycle runs every *enabled* zone in order, which covers the common case: toggle the
`Enable …` switches, press Start.

If you need an arbitrary order, or a one-off pair, the same `examples/esphome-actions.yaml`
snippet exposes the controller's queue to Home Assistant. Then a script can do:

```yaml
script:
  run_front_lawn_then_back_garden:
    alias: Front Lawn then Back Garden
    sequence:
      - action: esphome.<device>_clear_queue
      - action: esphome.<device>_queue_zone
        data:
          valve: 1          # 0-based position in your sprinkler `valves:` list
      - action: esphome.<device>_queue_zone
        data:
          valve: 3
      - action: esphome.<device>_start_queue
```

Queued zones run for their own configured duration × multiplier. Queued valves ignore the
enable switches, so this works even with every zone disabled.

**Do not use HA's `group:` domain or the Group helper for watering zones.** They switch every
member on *at once*, which opens all the valves simultaneously — halving pressure to each zone
and doubling flow through a shared master relay. It appears to work while watering badly.

### Zone groups

A group waters its member zones **one after another**. Add a `groups:` list and the card renders
one button per group — no Home Assistant script, no helpers, nothing to paste into YAML:

```yaml
type: custom:irrigation-tile-card
# ESPHome node name, so the card can call the controller's queue actions
prefix: my_controller

# ... the usual config ...

groups:
  - name: Gardens
    icon: mdi:flower
    zones:                       # valve entity ids, or zone names
      - switch.my_controller_front_garden_west_side
      - switch.my_controller_back_garden
    running: input_boolean.gardens_running   # optional, see below
```

| Key | Required | Notes |
| --- | --- | --- |
| `prefix` | for groups | ESPHome **node name** (`esphome: name:`), not the friendly name. Actions appear in HA as `esphome.<node_name>_<action>` |
| `name` | ✅ | Button label |
| `zones` | ✅ | Members, in watering order. Accepts valve entity ids or zone `name`s; unknown members are rejected so typos fail loudly |
| `running` | | A helper that is ON for the whole group run — see below |
| `script` | | Optional escape hatch: if set, the card calls this script instead of driving the queue itself |

Tapping the button runs `clear_queue` → `queue_zone` per member → `start_queue`, so the
controller waters them in sequence and stops at the end. This needs the `api: actions:` block
from [`examples/esphome-actions.yaml`](examples/esphome-actions.yaml) flashed to the device.

**`valve_index`.** Each zone needs its 0-based position in the ESPHome `valves:` list, because
that's how the queue actions address a valve. It defaults to the zone's position in the card's
`zones:` list, which is correct whenever the two lists are in the same order. If they differ, set
it explicitly:

```yaml
zones:
  - name: Front Lawn
    valve: switch.my_controller_front_lawn
    valve_index: 1          # position in the ESPHome `valves:` list
```

Getting this wrong waters the wrong zone, so the card disables the button and says which zones are
missing an index rather than guessing.

**If the card can't run a group** it disables the button and the tooltip explains why:

| Tooltip | Cause |
| --- | --- |
| `Set prefix:` … | No `prefix:` configured |
| `Set valve_index for: …` | Those zones have no usable position |
| `Queue actions not found — flash …` | The ESPHome `api: actions:` block isn't flashed |

While a group runs the card shows **"Group: <name>"**, a position pill in the hero
(`1/2`), and the remaining members as `next` / `2nd` in the zone list. Group buttons are
disabled while anything else is watering, since starting one clears the queue.

<p align="center">
  <img src="docs/preview-groups.png" alt="A group run in progress" width="380">
</p>

**Why `running` matters.** A group run is driven by `start_from_queue`, which turns
auto-advance **off** — the same state as tapping a single zone. Without a helper, the card can
only *infer* a group from "auto-advance is off and the active valve is a member", so tapping one
of the group's zones by hand is indistinguishable from a group run and is reported as one. Set
`running:` to a helper that is on for the duration and the card becomes exact;
[`examples/ha-zone-groups.yaml`](examples/ha-zone-groups.yaml) includes the `input_boolean` and
the automation that clears it when the controller stops.

A group run is driven by `start_from_queue`, which forces auto-advance off. The card only draws
its queue when auto-advance is on, so during a group run it reports **"Single zone"** and shows
no upcoming zones. The zones still water in sequence; only the card's description is incomplete.

> **Careful:** a full cycle with *no* zones enabled doesn't do nothing — the firmware
> auto-enables and runs **every** valve. Never leave all the enable switches off and press Start
> expecting a no-op.

## Excluding a zone

Leaving a zone out of the card's `zones:` list only hides it. **The firmware still runs it**
as part of a full cycle if its `Enable …` switch is on — so the card and the controller will
disagree: the cycle will take longer than the card claims, and during that zone the card has
nothing to report.

To exclude a zone properly, turn off its **enable switch** too:

```
switch.your_device_enable_<zone>   ->  off
```

The controller then skips it in full cycles, and the card's queue matches reality.

If that valve isn't irrigation at all — a misting line, a hose tap — it's worth going further
and taking it out of the `sprinkler` controller in ESPHome. A zone that isn't part of the
watering schedule doesn't belong in the schedule's controller, and leaving it there means
every full cycle has to think about it.

As a safety net, if the controller is running a valve this card doesn't list, the card says
**"Zone not on this card"** with the elapsed time and a Stop button, rather than claiming to be
idle.

> **Careful:** a full cycle with *no* zones enabled doesn't do nothing — the firmware
> auto-enables and runs **every** valve. Never leave all the enable switches off and press Start
> expecting a no-op.

### Turning an excluded valve into a plain switch

If the valve isn't irrigation at all (a misting line, a hose tap), take it out of the `sprinkler`
block and give it its own switch:

```yaml
switch:
  - platform: template
    name: Deck Misters
    id: deck_misters_sw
    optimistic: false
    lambda: |-
      return id(relay_deck_misters).state;
    turn_on_action:
      - switch.turn_on: relay_deck_misters
    turn_off_action:
      - switch.turn_off: relay_deck_misters
```

It then appears in Home Assistant as a normal switch you can hang a Zigbee button off.

**If that valve needs a shared master/pump relay, the two owners will fight over it.** The
sprinkler controller turns its `pump_switch_id` off at the end of every zone, so a manually-opened
master gets closed underneath your misting, silently. Guard both sides:

```yaml
sprinkler:
  - id: irrigation_ctrlr
    main_switch:
      name: Irrigation
      id: irrigation_main_sw      # main is on whenever a valve is active
      on_turn_on:
        # Close the misting valve so the two don't split pressure. Do NOT
        # close the master here: this fires when the zone valve opens, i.e.
        # after pump_start_valve_delay, so it would cut water to that zone.
        - switch.turn_off: relay_deck_misters
      on_turn_off:
        # Release the master once the cycle is done and pump_stop_pump_delay
        # has elapsed, in case misting had opened it.
        - delay: 2s
        - if:
            condition:
              and:
                - switch.is_off: irrigation_main_sw
                - switch.is_off: relay_deck_misters
            then:
              - switch.turn_off: relay_master_valve

switch:
  - platform: template
    name: Deck Misters
    id: deck_misters_sw
    optimistic: false
    lambda: |-
      return id(relay_deck_misters).state;
    turn_on_action:
      - if:
          condition:
            switch.is_on: irrigation_main_sw
          then:
            - logger.log:
                format: "Deck Misters: refused - irrigation cycle is running"
                level: WARN
          else:
            - switch.turn_on: relay_master_valve
            - switch.turn_on: relay_deck_misters
    turn_off_action:
      - switch.turn_off: relay_deck_misters
      - if:
          condition:
            switch.is_off: irrigation_main_sw   # don't cut an active zone
          then:
            - switch.turn_off: relay_master_valve
```

Two details that are easy to get wrong:

- **Don't close the master in `main_switch.on_turn_on`.** That trigger fires when the *zone*
  valve opens, which is after `pump_start_valve_delay` — closing the master there cuts the water
  to the zone that just started.
- **Guard the turn-off.** An automation sending `turn_off` to a switch that's already off can
  still run the action; without the condition that would close the master mid-zone.

## Behaviour notes

- **Queue badges show position, not just "next".** The immediately-next zone is labelled
  `next`; the ones after it get an ordinal pill (`2nd`, `3rd`, …) so it's obvious they aren't
  all next in line.
- **Only list zones that are in the watering schedule.** See [Excluding a zone](#excluding-a-zone):
  dropping a zone from `zones:` hides it but doesn't stop the firmware running it.
- **Single-zone runs deliberately show no queue.** Tapping a zone turns one valve on, which the
  firmware treats as "run this one valve" and disables auto-advance. Showing a queue there
  would be a lie — and Skip is hidden for the same reason.
- **`done` ticks are session state.** A zone is marked `done` when the running valve changes,
  and cleared when the controller stops. It resets if you reload mid-cycle. The short gap the
  firmware leaves between zones keeps the finished zone marked.
- **"Time left" comes from `last_changed`**, so it inherits the one-or-two-second reporting
  latency of the ESPHome → HA state push. It is not a separate countdown owned by the card.
- **Changing the multiplier mid-run** affects the next zone, not the current one — matching the
  documented firmware behaviour.

## Development

```bash
npm install
npm run build      # -> dist/irrigation-tile-card.js
npm run watch

npm run preview    # local harness with mock states and real MDI icons
cd test/dist && python3 -m http.server 8899
# open http://localhost:8899/?scene=cycle&theme=dark
```

Preview scenes: `cycle`, `single`, `idle`. Themes: `dark`, `light`.

`dist/` is committed so HACS can serve it directly. CI verifies it matches `src/` — run
`npm run build` before tagging a release.

## Licence

MIT
