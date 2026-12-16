# Comfort Zone Card

[![GitHub release](https://img.shields.io/github/v/release/Barma-lej/comfort-zone-card?style=flat-square)](https://github.com/Barma-lej/comfort-zone-card/releases/latest)
[![Downloads](https://img.shields.io/github/downloads/Barma-lej/comfort-zone-card/total?style=flat-square&label=downloads)](https://github.com/Barma-lej/comfort-zone-card/releases)
[![Downloads@latest](https://img.shields.io/github/downloads/Barma-lej/comfort-zone-card/latest/total?style=flat-square&label=downloads%40latest)](https://github.com/Barma-lej/comfort-zone-card/releases/latest)
[![HACS](https://img.shields.io/badge/HACS-Custom-orange.svg?style=flat-square)](https://github.com/hacs/integration)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg?style=flat-square)](LICENSE)
[![Buy Me a Coffee](https://img.shields.io/badge/Buy%20me%20a%20coffee-FFDD00?style=flat-square&logo=buymeacoffee&logoColor=black)](https://buymeacoffee.com/barma)

**English** · [Русский](README.ru.md)

A Home Assistant Lovelace card that shows how comfortable a room is, based on temperature and humidity, and compares it with the outdoor conditions.

<p align="center"><img src="docs/en/rooms.png" width="620" alt="Several rooms on one card"></p>

<table>
  <tr>
    <td align="center"><img src="docs/en/single.png" width="260"><br><sub>One room, target above</sub></td>
    <td align="center"><img src="docs/en/side.png" width="400"><br><sub>Target left (<code>layout: target-left</code>)</sub></td>
  </tr>
  <tr>
    <td align="center"><img src="docs/en/outdoor.png" width="260"><br><sub>Outdoor only, summer</sub></td>
    <td align="center"><img src="docs/en/notarget.png" width="220">&nbsp;<img src="docs/en/history.png" width="260"><br><sub>Without target · history expanded</sub></td>
  </tr>
</table>

## Features

- 🎯 **Comfort target**: inner ring = optimal zone, outer ring = acceptable zone; *hot / cold* on the vertical axis, *dry / humid* on the horizontal one. Separate dots for **indoor** and **outdoor** (outdoor is judged on the feels-like temperature).
- 🏷️ **Status in words** in the header: "Cool and dry", "Comfortable and humid", "Comfortable". Clear even without the target.
- 🌡️ **Readings**: temperature, humidity, dew point; outdoor temperature, humidity, feels-like, UV index. Click a value to open its history.
- 💡 **Short recommendations**: air the room, turn on the humidifier / dehumidifier, cool the room, turn the heating up or down, mould risk, stay in the shade, use sunscreen, wear a hat, take an umbrella… Outdoor tips are labelled "Outdoor:".
- 🏠 **Several rooms on one card**: one target with all rooms, a compact row per room, recommendations only where something is off.
- ↕️ **Trend arrows**: ↑ / ↓ next to a value that changed noticeably over the last hour (0.5 °C or 3 % RH), from the Home Assistant recorder.
- 🚫 **Unavailable sensors**: a room whose sensor is unavailable stays in the list, greyed out and marked "Unavailable".
- 🔗 **Click a room name** to open its area (taken from the sensor, or set with `area`) or any dashboard (`navigation_path`).
- 🏞️ **Outdoor only**: works without indoor sensors.
- 📐 **Scales with the card**: every size is relative to the card width (container queries), so the card looks right in a narrow column, the sections view and a wide panel alike.
- 🧭 **Layouts**: target above the readings, target left or right; target and readings can be switched off.
- 📊 **History** under a spoiler, using Home Assistant's own history graph. All configured sensors are shown by default.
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
    area: bedroom                      # optional: area opened on click (default: the sensor's area)
    navigation_path: /dashboard-home/bedroom   # optional: open this view instead of the area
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
  show_trend: true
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

`demo/index.html` renders the card with mock data (serve the repo root with any static server). `demo/screens.html?card=rooms&lang=en` renders the single cards used for the README screenshots (`card`: `single`, `side`, `rooms`, `outdoor`, `notarget`, `history`; `lang`: `en`, `ru`, `de`).

## Releasing

Bump `version` in `package.json` and `VERSION` in `src/comfort-zone-card.ts`, then publish a GitHub release with a tag like `v0.2.0`. The release workflow builds the card and attaches `comfort-zone-card.js` to it.

## Translations

The card follows your Home Assistant language: English, Deutsch, Русский. Want to add or improve a language? See [TRANSLATING.md](TRANSLATING.md): a translation is a single file, no programming needed.

## Credits

The visual design is inspired by [Air Comfort Card](https://github.com/mrded/ha-air-comfort-card) by [@mrded](https://github.com/mrded). Comfort Zone Card is a separate implementation with its own code.

## Support

If you like the card, you can [buy me a coffee](https://buymeacoffee.com/barma) ☕ Thank you!

## License

MIT
