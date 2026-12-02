# Changelog

All notable changes to this project are documented here.
This project follows [Semantic Versioning](https://semver.org/).

## [1.1.0] — 2026-12-02

### Added

- Queue list with `done` / `running` / `next` / ordinal / `skipped` states, in cycle order
  (honours the controller's `reverse` switch).
- Optional **Skip** button to end the current zone early via `sprinkler.next_valve`.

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
