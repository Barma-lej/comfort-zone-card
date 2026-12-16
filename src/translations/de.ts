import type { Translation } from "./types";

/** Deutsch */
const de: Translation = {
  language: "Deutsch",

  // Texts on the card
  card: {
    title: "Komfort",
    hot: "Warm",
    cold: "Kalt",
    dry: "Trocken",
    humid: "Feucht",
    indoor: "Innen",
    outdoor: "Außen",
    temperature: "Temperatur",
    humidity: "Luftfeuchte",
    dew_point: "Taupunkt",
    feels_like: "Gefühlt",
    uv_index: "UV",
    comfortable: "Behaglich",
    not_everywhere: "Nicht überall behaglich",
    acceptable: "Akzeptabel",
    uncomfortable: "Unbehaglich",
    show_history: "Verlauf anzeigen",
    hide_history: "Verlauf ausblenden",
    unavailable: "Nicht verfügbar",
  },

  // Recommendations: short, imperative
  recommendations: {
    all_good: "Alles im grünen Bereich",
    heat_up: "Heizung höher stellen",
    heat_down: "Heizung herunterdrehen",
    cool_down: "Raum abkühlen",
    cool_ventilate: "Lüften, draußen ist es kühler",
    close_windows_day: "Tagsüber Fenster und Rollläden geschlossen halten",
    humidify: "Luftbefeuchter einschalten",
    dehumidify: "Luftentfeuchter einschalten",
    ventilate: "Raum lüften",
    mold_risk: "Schimmelgefahr: lüften und kalte Wände prüfen",
    out_hat: "Mütze und Handschuhe anziehen",
    out_warm_clothes: "Warm anziehen",
    out_shade: "Im Schatten bleiben",
    out_sunscreen: "Sonnencreme benutzen",
    out_drink: "Viel trinken",
    out_umbrella: "Regenschirm mitnehmen",
    out_wind: "Starker Wind, Vorsicht",
  },

  // Status in words: "<temperature> <and> <humidity>", e.g. "Cool and dry".
  // Humidity words are lower-case because they follow the temperature word.
  status: {
    temperature: {
      "-2": "Kalt", // far below the comfort zone
      "-1": "Kühl", // slightly below
      "0": "Behaglich", // in the comfort zone
      "1": "Warm", // slightly above
      "2": "Heiß", // far above
    },
    humidity: {
      "-2": "sehr trocken", // far below the comfort zone
      "-1": "trocken", // slightly below
      "1": "feucht", // slightly above
      "2": "sehr feucht", // far above
    },
    and: "und",
  },

  // Visual editor: field labels
  editor: {
    name: "Titel (z. B. Raumname)",
    indoor: "Innen",
    outdoor: "Außen",
    rooms: "Räume (mehrere Räume auf einer Karte; ersetzt Innen)",
    temperature: "Temperatursensor",
    humidity: "Feuchtesensor",
    weather: "Wetter-Entität",
    uv_index: "UV-Index-Sensor",
    wind_speed: "Windgeschwindigkeit-Sensor",
    region: "Komfort-Norm",
    season: "Jahreszeit",
    layout: "Layout",
    display: "Anzeige",
    show_target: "Zielscheibe anzeigen",
    show_readings: "Messwerte anzeigen",
    show_outdoor_readings: "Außenwerte anzeigen",
    show_recommendations: "Empfehlungen anzeigen",
    show_dew_point: "Taupunkt anzeigen",
    show_feels_like: "Gefühlte Temperatur anzeigen",
    show_status: "Komfortstatus anzeigen",
    show_trend: "Trendpfeile anzeigen (Änderung in der letzten Stunde)",
    area: "Bereich (öffnet sich beim Klick auf den Raumnamen)",
    navigation_path: "Navigationspfad (statt des Bereichs)",
    history: "Verlauf",
    show_history: "Verlauf anzeigen",
    history_expanded: "Standardmäßig ausgeklappt",
    hours_to_show: "Stunden",
    entities: "Sensoren im Verlauf (Standard: alle konfigurierten Sensoren)",
  },

  // Visual editor: dropdown options
  options: {
    auto: "Automatisch",
    de: "Deutschland (DIN EN 16798-1 / UBA)",
    eu: "EU (EN 16798-1)",
    ru: "Russland / GUS (GOST 30494)",
    us: "USA / Kanada (ASHRAE 55)",
    uk: "UK / Irland (CIBSE)",
    winter: "Heizperiode",
    summer: "Kühlperiode",
    stacked: "Zielscheibe über Messwerten",
    "target-left": "Zielscheibe links",
    "target-right": "Zielscheibe rechts",
  },
};

export default de;
