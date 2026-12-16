# Comfort Zone Card

[![hacs_badge](https://img.shields.io/badge/HACS-Custom-orange.svg)](https://github.com/hacs/integration)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)

A Home Assistant Lovelace card that shows how comfortable a room is, based on temperature and humidity, and compares it with the outdoor conditions.

![Demo](docs/demo.png)

## Features

- 🎯 **Comfort target**: inner ring = optimal zone, outer ring = acceptable zone; *hot / cold* on the vertical axis, *dry / humid* on the horizontal one. Separate dots for **indoor** and **outdoor** (outdoor is judged on the feels-like temperature).
- 🌡️ **Readings**: temperature, humidity, dew point; outdoor temperature, humidity, feels-like, UV index. Click a value to open its history.
- 💡 **Short recommendations**: air the room, turn on the humidifier / dehumidifier, cool the room, turn the heating up or down, mould risk, stay in the shade, use sunscreen, wear a hat, take an umbrella…
- 🏠 **Several rooms on one card**: one target with all rooms, a compact row per room, recommendations only where something is off.
- 🏞️ **Outdoor only**: works without indoor sensors.
- 📐 **Scales with the card**: every size is relative to the card width (container queries), so the card looks right in a narrow column, the sections view and a wide panel alike.
- 🧭 **Layouts**: target above the readings, target left or right; target and readings can be switched off.
- 📊 **History** under a spoiler, using Home Assistant's own history graph.
- 🌍 **Regional standards**, picked automatically from the Home Assistant country (fallback: Germany):

  | Setting | Standard | Heating season, °C (optimal / acceptable) | RH, % |
  |---|---|---|---|
  | `de` | DIN EN 16798-1 Kat. II / Umweltbundesamt | 20–23 / 18–25 | 40–60 / 30–65 |
  | `eu` | EN 16798-1 Cat. II | 20–24 / 19–25 | 30–60 / 25–70 |
  | `ru` | ГОСТ 30494-2011 | 20–22 / 18–24 | 30–45 / 25–60 |
  | `us` | ASHRAE 55 / EPA | 20–23.5 / 19–24.5 | 30–50 / 25–60 |
  | `uk` | CIBSE Guide A / WHO | 20–23 / 18–25 | 40–60 / 30–70 |

  Cooling-season values are in [`src/comfort.ts`](src/comfort.ts). The season is chosen from the outdoor temperature, otherwise from the month and hemisphere.
- 🗣️ English, Deutsch, Русский. Visual editor included.

## Installation

### HACS (custom repository)

[![Open your Home Assistant instance and open this repository inside HACS.](https://my.home-assistant.io/badges/hacs_repository.svg)](https://my.home-assistant.io/redirect/hacs_repository/?owner=Barma-lej&repository=comfort-zone-card&category=plugin)

Click the button above, or add it manually:

1. HACS → ⋮ → *Custom repositories* → add `https://github.com/Barma-lej/comfort-zone-card`, type **Dashboard**.
2. Install **Comfort Zone Card** and reload the browser.

### Manual

Download `comfort-zone-card.js` from the [latest release](https://github.com/Barma-lej/comfort-zone-card/releases), put it into `config/www/` and add a dashboard resource `/local/comfort-zone-card.js` (JavaScript module).

## Configuration

Minimal:

```yaml
type: custom:comfort-zone-card
indoor:
  temperature: sensor.living_room_temperature
  humidity: sensor.living_room_humidity
```

Outdoor only (no indoor sensors — the card then shows the outdoor climate as its main subject):

```yaml
type: custom:comfort-zone-card
name: Outdoor
outdoor:
  temperature: sensor.outdoor_temperature
  humidity: sensor.outdoor_humidity
  wind_speed: sensor.wind_speed   # optional, for a wind-chill "feels like"
```

Several rooms on one card: one target with a numbered dot per room, a row per room with temperature, humidity and status, a shared outdoor block. Recommendations are shown only for rooms that need attention.

```yaml
type: custom:comfort-zone-card
name: Flat
rooms:
  - name: Living room
    temperature: sensor.living_room_temperature
    humidity: sensor.living_room_humidity
  - name: Bedroom        # optional, defaults to the sensor name
    temperature: sensor.bedroom_temperature
    humidity: sensor.bedroom_humidity
outdoor:
  weather: weather.home
```

Full:

```yaml
type: custom:comfort-zone-card
name: Living room
indoor:
  temperature: sensor.living_room_temperature
  humidity: sensor.living_room_humidity
outdoor:
  weather: weather.home              # temperature, humidity, wind, UV, condition
  temperature: sensor.outdoor_temp   # optional, overrides the weather entity
  humidity: sensor.outdoor_humidity  # optional, overrides the weather entity
  uv_index: sensor.uv_index          # optional
  wind_speed: sensor.wind_speed      # optional
region: auto        # auto | de | eu | ru | us | uk
season: auto        # auto | winter | summer
layout: stacked     # stacked | target-left | target-right
display:
  show_target: true
  show_readings: true
  show_outdoor_readings: true
  show_recommendations: true
  show_dew_point: true
  show_feels_like: true
  show_status: true
history:
  show_history: true
  history_expanded: false
  hours_to_show: 24
  entities:          # default: all configured indoor and outdoor sensors
    - sensor.living_room_temperature
    - sensor.living_room_humidity
```

## Sections view

The card reports an automatic height (`rows: auto`), so it grows when the history is expanded. If you set a fixed height in the layout tab (`grid_options.rows`), the card stays inside that height and scrolls instead.

## Development

```bash
npm install
npm test          # comfort logic tests
npm run build     # dist/comfort-zone-card.js
npm run watch
```

`demo/index.html` renders the card with mock data (serve the repo root with any static server).

## Releasing

Bump `version` in `package.json` and `VERSION` in `src/comfort-zone-card.ts`, then publish a GitHub release with a tag like `v0.2.0`. The release workflow builds the card and attaches `comfort-zone-card.js` to it.

## License

MIT
