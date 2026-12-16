# Comfort Zone Card

[![GitHub release](https://img.shields.io/github/v/release/Barma-lej/comfort-zone-card?style=flat-square)](https://github.com/Barma-lej/comfort-zone-card/releases/latest)
[![Downloads](https://img.shields.io/github/downloads/Barma-lej/comfort-zone-card/total?style=flat-square&label=downloads)](https://github.com/Barma-lej/comfort-zone-card/releases)
[![Downloads@latest](https://img.shields.io/github/downloads/Barma-lej/comfort-zone-card/latest/total?style=flat-square&label=downloads%40latest)](https://github.com/Barma-lej/comfort-zone-card/releases/latest)
[![HACS](https://img.shields.io/badge/HACS-Custom-orange.svg?style=flat-square)](https://github.com/hacs/integration)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg?style=flat-square)](LICENSE)
[![Buy Me a Coffee](https://img.shields.io/badge/Buy%20me%20a%20coffee-FFDD00?style=flat-square&logo=buymeacoffee&logoColor=black)](https://buymeacoffee.com/barma)

[English](README.md) · **Русский**

Карточка для Home Assistant, которая показывает, насколько комфортно в помещении по температуре и влажности, и сравнивает это с погодой на улице.

<p align="center"><img src="docs/ru/rooms.png" width="620" alt="Несколько комнат на одной карточке"></p>

<table>
  <tr>
    <td align="center"><img src="docs/ru/single.png" width="260"><br><sub>Одна комната, мишень сверху</sub></td>
    <td align="center"><img src="docs/ru/side.png" width="400"><br><sub>Мишень слева (<code>layout: target-left</code>)</sub></td>
  </tr>
  <tr>
    <td align="center"><img src="docs/ru/outdoor.png" width="260"><br><sub>Только улица, лето</sub></td>
    <td align="center"><img src="docs/ru/notarget.png" width="220">&nbsp;<img src="docs/ru/history.png" width="260"><br><sub>Без мишени · история открыта</sub></td>
  </tr>
</table>

## Возможности

- 🎯 **Мишень комфорта**: внутреннее кольцо — оптимальная зона, внешнее — допустимая. По вертикали *жарко / холодно*, по горизонтали *сухо / влажно*. Отдельные точки для **помещения** и **улицы** (улица оценивается по температуре «ощущается как»).
- 🏷️ **Статус словами** в заголовке: «Прохладно и сухо», «Комфортно и влажно», «Комфортно». Понятно и без мишени.
- 🌡️ **Показания**: температура, влажность, точка росы; на улице температура, влажность, «ощущается как» и УФ-индекс. Клик по значению открывает его историю.
- 💡 **Короткие рекомендации**: проветрите, включите увлажнитель или осушитель, охладите помещение, прибавьте или убавьте отопление, риск плесени, держитесь в тени, нанесите солнцезащитный крем, наденьте шапку, возьмите зонт… Уличные рекомендации подписаны «Улица:».
- 🏠 **Несколько комнат на одной карточке**: одна мишень со всеми комнатами, компактная строка на комнату, рекомендации только там, где что-то не так.
- ↕️ **Стрелки тренда**: ↑ / ↓ возле значения, которое заметно изменилось за последний час (на 0,5 °C или 3 % влажности), по данным истории Home Assistant.
- 🚫 **Недоступные датчики**: комната с недоступным датчиком остаётся в списке, серой и с пометкой «Недоступно».
- 🔗 **Нажатие на название комнаты** открывает её область (берётся из датчика или задаётся `area`) или любой дашборд (`navigation_path`).
- 🏞️ **Только улица**: карточка работает и без датчиков помещения.
- 📐 **Масштабируется вместе с карточкой**: все размеры считаются от ширины карточки (container queries), поэтому она одинаково хорошо выглядит в узкой колонке, в разделах (sections) и на широкой панели.
- 🧭 **Расположение**: мишень над показаниями, слева или справа; мишень и показания можно отключить.
- 📊 **История** под спойлером на стандартном графике Home Assistant. По умолчанию в ней все добавленные датчики.
- 🌍 **Региональные нормы** выбираются автоматически по стране из настроек Home Assistant (если страна не задана, используется Германия):

  | Значение | Норма | Отопительный период, °C (оптимально / допустимо) | Влажность, % |
  |---|---|---|---|
  | `de` | DIN EN 16798-1 Kat. II / Umweltbundesamt | 20–23 / 18–25 | 40–60 / 30–65 |
  | `eu` | EN 16798-1 Cat. II | 20–24 / 19–25 | 30–60 / 25–70 |
  | `ru` | ГОСТ 30494-2011 | 20–22 / 18–24 | 30–45 / 25–60 |
  | `us` | ASHRAE 55 / EPA | 20–23.5 / 19–24.5 | 30–50 / 25–60 |
  | `uk` | CIBSE Guide A / WHO | 20–23 / 18–25 | 40–60 / 30–70 |

  Значения для тёплого периода — в [`src/comfort.ts`](src/comfort.ts). Сезон определяется по уличной температуре, а если её нет — по месяцу и полушарию.
- 🗣️ Русский, Deutsch, English. Есть визуальный редактор.

## Установка

### HACS (пользовательский репозиторий)

[![Открыть репозиторий в HACS вашего Home Assistant.](https://my.home-assistant.io/badges/hacs_repository.svg)](https://my.home-assistant.io/redirect/hacs_repository/?owner=Barma-lej&repository=comfort-zone-card&category=plugin)

Нажмите кнопку выше или добавьте вручную:

1. HACS → ⋮ → *Пользовательские репозитории* → добавьте `https://github.com/Barma-lej/comfort-zone-card`, тип **Dashboard**.
2. Установите **Comfort Zone Card** и обновите страницу браузера.

### Вручную

Скачайте `comfort-zone-card.js` из [последнего релиза](https://github.com/Barma-lej/comfort-zone-card/releases), положите в `config/www/` и добавьте ресурс дашборда `/local/comfort-zone-card.js` (модуль JavaScript).

## Настройка

Минимально:

```yaml
type: custom:comfort-zone-card
indoor:
  temperature: sensor.living_room_temperature
  humidity: sensor.living_room_humidity
```

Только улица (без датчиков помещения — тогда главным на карточке становится климат на улице):

```yaml
type: custom:comfort-zone-card
name: Улица
outdoor:
  temperature: sensor.outdoor_temperature
  humidity: sensor.outdoor_humidity
  wind_speed: sensor.wind_speed   # необязательно, для «ощущается как» с учётом ветра
```

Несколько комнат на одной карточке: одна мишень с пронумерованной точкой для каждой комнаты, по строке на комнату с температурой, влажностью и статусом, общий блок улицы. Рекомендации показываются только для комнат, где что-то не так.

```yaml
type: custom:comfort-zone-card
name: Квартира
rooms:
  - name: Гостиная
    temperature: sensor.living_room_temperature
    humidity: sensor.living_room_humidity
  - name: Спальня        # необязательно, по умолчанию имя датчика
    temperature: sensor.bedroom_temperature
    humidity: sensor.bedroom_humidity
    area: bedroom                      # необязательно: область по нажатию (по умолчанию область датчика)
    navigation_path: /dashboard-home/bedroom   # необязательно: открыть этот вид вместо области
outdoor:
  weather: weather.home
```

Все параметры:

```yaml
type: custom:comfort-zone-card
name: Гостиная
indoor:
  temperature: sensor.living_room_temperature
  humidity: sensor.living_room_humidity
outdoor:
  weather: weather.home              # температура, влажность, ветер, УФ, состояние погоды
  temperature: sensor.outdoor_temp   # необязательно, важнее данных weather
  humidity: sensor.outdoor_humidity  # необязательно, важнее данных weather
  uv_index: sensor.uv_index          # необязательно
  wind_speed: sensor.wind_speed      # необязательно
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
  entities:          # по умолчанию: все добавленные датчики помещения и улицы
    - sensor.living_room_temperature
    - sensor.living_room_humidity
```

## Макет «Разделы» (sections)

Карточка сообщает автоматическую высоту (`rows: auto`), поэтому растёт, когда открывается история. Если задать фиксированную высоту на вкладке «Макет» (`grid_options.rows`), карточка остаётся в этой высоте и прокручивается внутри.

## Разработка

```bash
npm install
npm test          # тесты логики комфорта
npm run build     # dist/comfort-zone-card.js
npm run watch
```

`demo/index.html` показывает карточку на тестовых данных (раздайте корень репозитория любым статическим сервером). `demo/screens.html?card=rooms&lang=ru` показывает отдельные карточки для скриншотов README (`card`: `single`, `side`, `rooms`, `outdoor`, `notarget`, `history`; `lang`: `en`, `ru`, `de`).

## Выпуск версии

Поднимите `version` в `package.json` и `VERSION` в `src/comfort-zone-card.ts`, затем опубликуйте релиз на GitHub с тегом вида `v0.2.0`. Workflow сам соберёт карточку и приложит `comfort-zone-card.js` к релизу.

## Переводы

Карточка показывается на языке профиля Home Assistant: English, Deutsch, Русский. Хотите добавить или улучшить перевод? Инструкция в [TRANSLATING.md](TRANSLATING.md): перевод — это один файл, программировать не нужно.

## Благодарности

Дизайн навеян карточкой [Air Comfort Card](https://github.com/mrded/ha-air-comfort-card) от [@mrded](https://github.com/mrded). Comfort Zone Card — отдельная реализация со своим кодом.

## Поддержка

Если карточка вам нравится, можно [угостить автора кофе](https://buymeacoffee.com/barma) ☕ Спасибо!

## Лицензия

MIT
