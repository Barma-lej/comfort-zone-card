import type { Level, RecKey } from "./comfort";

type Dict = Record<string, string>;

const en: Dict = {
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
  // recommendations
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
};

const de: Dict = {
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
};

const ru: Dict = {
  title: "Комфорт",
  hot: "Жарко",
  cold: "Холодно",
  dry: "Сухо",
  humid: "Влажно",
  indoor: "Дома",
  outdoor: "Улица",
  temperature: "Температура",
  humidity: "Влажность",
  dew_point: "Точка росы",
  feels_like: "Ощущается",
  uv_index: "УФ",
  comfortable: "Комфортно",
  not_everywhere: "Не везде комфортно",
  acceptable: "Допустимо",
  uncomfortable: "Некомфортно",
  show_history: "Показать историю",
  hide_history: "Скрыть историю",
  unavailable: "Недоступно",
  all_good: "Всё в норме",
  heat_up: "Включите отопление",
  heat_down: "Убавьте отопление",
  cool_down: "Охладите помещение",
  cool_ventilate: "Проветрите, на улице прохладнее",
  close_windows_day: "Днём держите окна и шторы закрытыми",
  humidify: "Включите увлажнитель",
  dehumidify: "Включите осушитель",
  ventilate: "Проветрите помещение",
  mold_risk: "Риск плесени: проветрите и проверьте холодные стены",
  out_hat: "Наденьте шапку и перчатки",
  out_warm_clothes: "Оденьтесь потеплее",
  out_shade: "Держитесь в тени",
  out_sunscreen: "Используйте солнцезащитный крем",
  out_drink: "Пейте больше воды",
  out_umbrella: "Возьмите зонт",
  out_wind: "Сильный ветер, будьте осторожны",
};

const editor: Record<string, Dict> = {
  en: {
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
    history: "History",
    show_history: "Show history",
    history_expanded: "Expanded by default",
    hours_to_show: "Hours to show",
    entities: "Sensors in history (default: all configured sensors)",
  },
  de: {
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
    history: "Verlauf",
    show_history: "Verlauf anzeigen",
    history_expanded: "Standardmäßig ausgeklappt",
    hours_to_show: "Stunden",
    entities: "Sensoren im Verlauf (Standard: alle konfigurierten Sensoren)",
  },
  ru: {
    name: "Заголовок (например, комната)",
    indoor: "Помещение",
    outdoor: "Улица",
    rooms: "Комнаты (несколько на одной карточке, вместо «Помещение»)",
    temperature: "Датчик температуры",
    humidity: "Датчик влажности",
    weather: "Сущность погоды",
    uv_index: "Датчик УФ-индекса",
    wind_speed: "Датчик скорости ветра",
    region: "Стандарт комфорта",
    season: "Сезон",
    layout: "Расположение",
    display: "Отображение",
    show_target: "Показывать мишень",
    show_readings: "Показывать показания",
    show_outdoor_readings: "Показывать показания улицы",
    show_recommendations: "Показывать рекомендации",
    show_dew_point: "Показывать точку росы",
    show_feels_like: "Показывать «ощущается как»",
    show_status: "Показывать статус комфорта",
    history: "История",
    show_history: "Показывать историю",
    history_expanded: "Развёрнута по умолчанию",
    hours_to_show: "Часов",
    entities: "Сенсоры в истории (по умолчанию все добавленные датчики)",
  },
};

const options: Record<string, Dict> = {
  en: {
    auto: "Automatic", de: "Germany (DIN EN 16798-1 / UBA)", eu: "EU (EN 16798-1)", ru: "Russia / CIS (GOST 30494)",
    us: "USA / Canada (ASHRAE 55)", uk: "UK / Ireland (CIBSE)", winter: "Heating season", summer: "Cooling season",
    stacked: "Target above readings", "target-left": "Target left", "target-right": "Target right",
  },
  de: {
    auto: "Automatisch", de: "Deutschland (DIN EN 16798-1 / UBA)", eu: "EU (EN 16798-1)", ru: "Russland / GUS (GOST 30494)",
    us: "USA / Kanada (ASHRAE 55)", uk: "UK / Irland (CIBSE)", winter: "Heizperiode", summer: "Kühlperiode",
    stacked: "Zielscheibe über Messwerten", "target-left": "Zielscheibe links", "target-right": "Zielscheibe rechts",
  },
  ru: {
    auto: "Автоматически", de: "Германия (DIN EN 16798-1 / UBA)", eu: "ЕС (EN 16798-1)", ru: "Россия / СНГ (ГОСТ 30494)",
    us: "США / Канада (ASHRAE 55)", uk: "Великобритания / Ирландия (CIBSE)", winter: "Отопительный период", summer: "Тёплый период",
    stacked: "Мишень над показаниями", "target-left": "Мишень слева", "target-right": "Мишень справа",
  },
};

const DICTS: Record<string, Dict> = { en, de, ru };

function lang(language?: string): string {
  const l = (language ?? "en").slice(0, 2).toLowerCase();
  return DICTS[l] ? l : "en";
}

export function t(language: string | undefined, key: string | RecKey): string {
  return DICTS[lang(language)][key] ?? en[key] ?? key;
}

export function te(language: string | undefined, key: string): string {
  return editor[lang(language)][key] ?? editor.en[key] ?? key;
}

export function to(language: string | undefined, key: string): string {
  return options[lang(language)][key] ?? options.en[key] ?? key;
}

const WORDS: Record<string, { t: Record<string, string>; h: Record<string, string>; and: string }> = {
  en: { t: {"-2":"Cold","-1":"Cool","0":"Comfortable","1":"Warm","2":"Hot"}, h: {"-2":"very dry","-1":"dry","1":"humid","2":"very humid"}, and: "and" },
  de: { t: {"-2":"Kalt","-1":"Kühl","0":"Behaglich","1":"Warm","2":"Heiß"}, h: {"-2":"sehr trocken","-1":"trocken","1":"feucht","2":"sehr feucht"}, and: "und" },
  ru: { t: {"-2":"Холодно","-1":"Прохладно","0":"Комфортно","1":"Тепло","2":"Жарко"}, h: {"-2":"очень сухо","-1":"сухо","1":"влажно","2":"очень влажно"}, and: "и" },
};

/** "Cool and dry", "Comfortable and humid", "Comfortable". */
export function describe(language: string | undefined, [tl, hl]: [Level, Level]): string {
  const w = WORDS[lang(language)];
  const temp = w.t[String(tl)];
  return hl === 0 ? temp : `${temp} ${w.and} ${w.h[String(hl)]}`;
}
