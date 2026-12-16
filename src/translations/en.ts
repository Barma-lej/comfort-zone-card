import type { Translation } from "./types";

/** English */
const en: Translation = {
  language: "English",

  // Texts on the card
  card: {
    title: "Comfort",
    hot: "Hot",
    cold: "Cold",
    dry: "Dry",
    humid: "Humid",
    indoor: "Indoor",
    outdoor: "Outdoor",
    temperature: "Temperature",
    humidity: "Humidity",
    dew_point: "Dew point",
    feels_like: "Feels like",
    uv_index: "UV",
    comfortable: "Comfortable",
    not_everywhere: "Not comfortable everywhere",
    acceptable: "Acceptable",
    uncomfortable: "Uncomfortable",
    show_history: "Show history",
    hide_history: "Hide history",
    unavailable: "Unavailable",
  },

  // Recommendations: short, imperative
  recommendations: {
    all_good: "All good, nothing to do",
    heat_up: "Turn up the heating",
    heat_down: "Turn the heating down",
    cool_down: "Cool the room down",
    cool_ventilate: "Air the room, it's cooler outside",
    close_windows_day: "Keep windows and blinds closed during the day",
    humidify: "Turn on the humidifier",
    dehumidify: "Turn on the dehumidifier",
    ventilate: "Air the room",
    mold_risk: "Mould risk: air the room and check cold walls",
    out_hat: "Wear a hat and gloves",
    out_warm_clothes: "Dress warmly",
    out_shade: "Stay in the shade",
    out_sunscreen: "Use sunscreen",
    out_drink: "Drink plenty of water",
    out_umbrella: "Take an umbrella",
    out_wind: "Strong wind, take care",
  },

  // Status in words: "<temperature> <and> <humidity>", e.g. "Cool and dry".
  // Humidity words are lower-case because they follow the temperature word.
  status: {
    temperature: {
      "-2": "Cold", // far below the comfort zone
      "-1": "Cool", // slightly below
      "0": "Comfortable", // in the comfort zone
      "1": "Warm", // slightly above
      "2": "Hot", // far above
    },
    humidity: {
      "-2": "very dry", // far below the comfort zone
      "-1": "dry", // slightly below
      "1": "humid", // slightly above
      "2": "very humid", // far above
    },
    and: "and",
  },

  // Visual editor: field labels
  editor: {
    name: "Title (e.g. room name)",
    indoor: "Indoor",
    outdoor: "Outdoor",
    rooms: "Rooms (several rooms on one card; replaces Indoor)",
    temperature: "Temperature sensor",
    humidity: "Humidity sensor",
    weather: "Weather entity",
    uv_index: "UV index sensor",
    wind_speed: "Wind speed sensor",
    region: "Comfort standard",
    season: "Season",
    layout: "Layout",
    display: "Display",
    show_target: "Show target",
    show_readings: "Show readings",
    show_outdoor_readings: "Show outdoor readings",
    show_recommendations: "Show recommendations",
    show_dew_point: "Show dew point",
    show_feels_like: "Show feels-like temperature",
    show_status: "Show comfort status",
    show_trend: "Show trend arrows (change over the last hour)",
    area: "Area (opens when the room name is clicked)",
    navigation_path: "Navigation path (instead of the area)",
    history: "History",
    show_history: "Show history",
    history_expanded: "Expanded by default",
    hours_to_show: "Hours to show",
    entities: "Sensors in history (default: all configured sensors)",
  },

  // Visual editor: dropdown options
  options: {
    auto: "Automatic",
    de: "Germany (DIN EN 16798-1 / UBA)",
    eu: "EU (EN 16798-1)",
    ru: "Russia / CIS (GOST 30494)",
    us: "USA / Canada (ASHRAE 55)",
    uk: "UK / Ireland (CIBSE)",
    winter: "Heating season",
    summer: "Cooling season",
    stacked: "Target above readings",
    "target-left": "Target left",
    "target-right": "Target right",
  },
};

export default en;
