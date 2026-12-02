# Changelog

All notable changes to this project are documented here.
This project follows [Semantic Versioning](https://semver.org/).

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
