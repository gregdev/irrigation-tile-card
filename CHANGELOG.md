# Changelog

All notable changes to this project are documented here.
This project follows [Semantic Versioning](https://semver.org/).

## [1.3.0] — 2026-12-08

### Added

- **Zone groups drive the controller's own queue, with no Home Assistant script.** With
  `prefix:` set to the ESPHome node name, tapping a group now calls `clear_queue` →
  `queue_zone` per member → `start_queue` on the controller directly. A group is just card
  config; the per-group `script:` key still works as an escape hatch.
- New optional `valve_index:` per zone: its 0-based position in the ESPHome `valves:` list. It
  defaults to the zone's position in `zones:`, which is only correct while the two lists are in
  the same order — set it explicitly and a group cannot queue the wrong valve.
- The card disables a group button and explains why in a tooltip when it can't run: `prefix:`
  not set, a member zone with no usable index, or the ESPHome `api: actions:` block not
  flashed.

### Fixed

- A group with a `script:` that isn't configured no longer renders an enabled button that does
  nothing when tapped.

### Docs

- ESPHome exposes user-defined actions as `esphome.<node_name>_<action>` — the node name is
  part of the service name, not a target. The README and examples use
  `esphome.waternator_5000_queue_zone` accordingly.
- `examples/ha-zone-groups.yaml` is now marked optional: the script, helper and automation are
  only needed when you drive groups by script instead of `prefix:`.

[1.3.0]: https://github.com/gregdev/irrigation-tile-card/releases/tag/v1.3.0

## [1.2.0] — 2026-12-08

### Added

- **Zone groups.** A `groups:` list renders one button per group in the tile; tapping it runs
  the group's script, which queues each member zone so they water one after another.
- Group runs are described properly: "Group: <name>" in the header, an `n/m` position pill in
  the hero, and the remaining members shown as `next` / `2nd` in the zone list.
- Optional `running:` helper per group. Without it the card infers a group run from
  "auto-advance off and the active valve is a member", which cannot tell a group run from
  tapping one of its zones by hand.
- **Tooltips** on the Auto, Reverse, Queue, Multiplier and Repeat chips, showing what each does
  and its current state. Anchored to grow inward so they can't be clipped by the card edge, and
  suppressed on touch where they would stick after a tap.

### Fixed

- A zone whose enable switch is off is no longer struck through as "skipped" while it is
  running or queued — queued valves run regardless of the enable switch, which matters for
  group runs.

### Docs

- `examples/ha-zone-groups.yaml` gains the `input_boolean` and automation that track a group
  run, and documents why HA's Group helper is wrong for watering zones.
- README gains a "Zone groups" section and the `groups:` configuration reference.

[1.2.0]: https://github.com/gregdev/irrigation-tile-card/releases/tag/v1.2.0

## [1.1.0] — 2026-12-02

### Added

- **Unmanaged-zone reporting.** If the controller is running a valve the card doesn't
  list (one left out of `zones:` but still enabled in ESPHome), the card now says
  "Zone not on this card" with the elapsed time and a Stop button, instead of sitting on
  "Starting…" for the whole zone.

### Fixed

- Preview harness now registers a real `<ha-card>` element, so the README screenshot shows
  the actual card surface.

### Docs

- New "Excluding a zone" section: dropping a zone from `zones:` hides it but does not stop the
  firmware running it — the enable switch must be turned off too.
- New "Running a specific sequence of zones" section using the controller's queue, with
  [`examples/esphome-actions.yaml`](examples/esphome-actions.yaml) exposing it to Home Assistant.
- Notes on sharing a master/pump relay with a standalone switch, including the trap that
  closing the master in `main_switch.on_turn_on` fires after `pump_start_valve_delay` and cuts
  water to the zone that just started.

### CI

- Official HACS validation workflow.

[1.1.0]: https://github.com/gregdev/irrigation-tile-card/releases/tag/v1.1.0

## [1.0.0] — 2026-12-02

Initial release.

### Added

- Single-tile card for ESPHome `sprinkler` controllers.
- Running zone with a draining countdown ring and an "ends at HH:MM" estimate.
- Time remaining for the active zone and for the rest of the cycle.
- Per-zone durations, tappable to open Home Assistant's duration editor.
- Mode chips for auto-advance, reverse and queue, plus multiplier and repeat values.
- Dark and light theming via Home Assistant CSS variables; responsive down to 300 px.
- Lit bundled inline — no CDN dependency, works offline.

[1.0.0]: https://github.com/gregdev/irrigation-tile-card/releases/tag/v1.0.0
