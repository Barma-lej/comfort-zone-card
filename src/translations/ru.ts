import type { Translation } from "./types";

/** Русский */
const ru: Translation = {
  language: "Русский",

  // Texts on the card
  card: {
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
  },

  // Recommendations: short, imperative
  recommendations: {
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
  },

  // Status in words: "<temperature> <and> <humidity>", e.g. "Cool and dry".
  // Humidity words are lower-case because they follow the temperature word.
  status: {
    temperature: {
      "-2": "Холодно", // far below the comfort zone
      "-1": "Прохладно", // slightly below
      "0": "Комфортно", // in the comfort zone
      "1": "Тепло", // slightly above
      "2": "Жарко", // far above
    },
    humidity: {
      "-2": "очень сухо", // far below the comfort zone
      "-1": "сухо", // slightly below
      "1": "влажно", // slightly above
      "2": "очень влажно", // far above
    },
    and: "и",
  },

  // Visual editor: field labels
  editor: {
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
    show_trend: "Показывать стрелки тренда (изменение за последний час)",
    area: "Область (открывается по нажатию на название комнаты)",
    navigation_path: "Путь навигации (вместо области)",
    history: "История",
    show_history: "Показывать историю",
    history_expanded: "Развёрнута по умолчанию",
    hours_to_show: "Часов",
    entities: "Сенсоры в истории (по умолчанию все добавленные датчики)",
  },

  // Visual editor: dropdown options
  options: {
    auto: "Автоматически",
    de: "Германия (DIN EN 16798-1 / UBA)",
    eu: "ЕС (EN 16798-1)",
    ru: "Россия / СНГ (ГОСТ 30494)",
    us: "США / Канада (ASHRAE 55)",
    uk: "Великобритания / Ирландия (CIBSE)",
    winter: "Отопительный период",
    summer: "Тёплый период",
    stacked: "Мишень над показаниями",
    "target-left": "Мишень слева",
    "target-right": "Мишень справа",
  },
};

export default ru;
