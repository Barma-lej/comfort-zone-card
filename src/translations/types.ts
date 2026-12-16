/**
 * Shape of a translation. Every language file must provide every key —
 * `npm run typecheck` and `npm test` report anything missing.
 * See TRANSLATING.md.
 */
export interface Translation {
  /** Language name in that language, e.g. "Deutsch". */
  language: string;
  card: Record<CardKey, string>;
  recommendations: Record<RecommendationKey, string>;
  status: {
    temperature: Record<"-2" | "-1" | "0" | "1" | "2", string>;
    humidity: Record<"-2" | "-1" | "1" | "2", string>;
    and: string;
  };
  editor: Record<EditorKey, string>;
  options: Record<OptionKey, string>;
}

export type CardKey =
  | "title" | "hot" | "cold" | "dry" | "humid" | "indoor" | "outdoor" | "temperature" | "humidity"
  | "dew_point" | "feels_like" | "uv_index" | "comfortable" | "not_everywhere" | "acceptable"
  | "uncomfortable" | "show_history" | "hide_history" | "unavailable";

export type RecommendationKey =
  | "all_good" | "heat_up" | "heat_down" | "cool_down" | "cool_ventilate" | "close_windows_day"
  | "humidify" | "dehumidify" | "ventilate" | "mold_risk" | "out_hat" | "out_warm_clothes"
  | "out_shade" | "out_sunscreen" | "out_drink" | "out_umbrella" | "out_wind";

export type EditorKey =
  | "name" | "indoor" | "outdoor" | "rooms" | "temperature" | "humidity" | "weather" | "uv_index"
  | "wind_speed" | "region" | "season" | "layout" | "display" | "show_target" | "show_readings"
  | "show_outdoor_readings" | "show_recommendations" | "show_dew_point" | "show_feels_like"
  | "show_status" | "show_trend" | "area" | "navigation_path" | "history" | "show_history" | "history_expanded" | "hours_to_show" | "entities";

export type OptionKey =
  | "auto" | "de" | "eu" | "ru" | "us" | "uk" | "winter" | "summer" | "stacked" | "target-left" | "target-right";
