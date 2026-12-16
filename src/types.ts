export interface HassEntity {
  entity_id: string;
  state: string;
  attributes: Record<string, any>;
  last_changed: string;
  last_updated: string;
}

export interface HomeAssistant {
  states: Record<string, HassEntity>;
  config: {
    country?: string | null;
    latitude?: number;
    unit_system?: { temperature?: string; wind_speed?: string };
  };
  locale?: { language: string };
  language?: string;
  entities?: Record<string, { entity_id: string; area_id?: string | null; device_id?: string | null }>;
  devices?: Record<string, { id: string; area_id?: string | null }>;
  areas?: Record<string, { area_id: string; name: string }>;
  callWS?<T>(msg: Record<string, unknown>): Promise<T>;
}

export type Layout = "stacked" | "target-left" | "target-right";

export interface ComfortZoneCardConfig {
  type: string;
  name?: string;
  indoor?: {
    temperature?: string;
    humidity?: string;
  };
  /** Multi-room mode: when set, replaces `indoor`. */
  rooms?: Array<{ name?: string; temperature: string; humidity: string; area?: string; navigation_path?: string }>;
  outdoor?: {
    weather?: string;
    temperature?: string;
    humidity?: string;
    uv_index?: string;
    wind_speed?: string;
  };
  region?: "auto" | "de" | "eu" | "ru" | "us" | "uk";
  season?: "auto" | "winter" | "summer";
  layout?: Layout;
  display?: {
    show_target?: boolean;
    show_readings?: boolean;
    show_outdoor_readings?: boolean;
    show_recommendations?: boolean;
    show_dew_point?: boolean;
    show_feels_like?: boolean;
    show_status?: boolean;
    show_trend?: boolean;
  };
  history?: {
    show_history?: boolean;
    history_expanded?: boolean;
    hours_to_show?: number;
    entities?: string[];
  };
}

export interface LovelaceCardEditor extends HTMLElement {
  hass?: HomeAssistant;
  setConfig(config: ComfortZoneCardConfig): void;
}

declare global {
  interface Window {
    customCards?: Array<{ type: string; name: string; description: string; preview?: boolean; documentationURL?: string }>;
    loadCardHelpers?: () => Promise<{ createCardElement(config: Record<string, unknown>): HTMLElement & { hass?: HomeAssistant } }>;
  }
}
