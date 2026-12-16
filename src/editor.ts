import { LitElement, html, nothing } from "lit";
import { customElement, property, state } from "lit/decorators.js";
import { te, to } from "./i18n";
import type { ComfortZoneCardConfig, HomeAssistant } from "./types";

const select = (lang: string | undefined, values: string[]) => ({
  select: { mode: "dropdown", options: values.map((v) => ({ value: v, label: to(lang, v) })) },
});

const sensor = (device_class?: string) => ({ entity: { domain: "sensor", ...(device_class ? { device_class } : {}) } });

function schema(lang?: string) {
  return [
    { name: "name", selector: { text: {} } },
    {
      name: "indoor",
      type: "expandable",
      expanded: true,
      icon: "mdi:home-thermometer",
      schema: [
        { name: "temperature", selector: sensor("temperature") },
        { name: "humidity", selector: sensor("humidity") },
      ],
    },
    {
      name: "rooms",
      selector: {
        object: {
          multiple: true,
          label_field: "name",
          fields: {
            name: { label: te(lang, "name"), selector: { text: {} } },
            temperature: { label: te(lang, "temperature"), required: true, selector: sensor("temperature") },
            humidity: { label: te(lang, "humidity"), required: true, selector: sensor("humidity") },
            area: { label: te(lang, "area"), selector: { area: {} } },
            navigation_path: { label: te(lang, "navigation_path"), selector: { navigation: {} } },
          },
        },
      },
    },
    {
      name: "outdoor",
      type: "expandable",
      icon: "mdi:weather-partly-cloudy",
      schema: [
        { name: "weather", selector: { entity: { domain: "weather" } } },
        { name: "temperature", selector: sensor("temperature") },
        { name: "humidity", selector: sensor("humidity") },
        { name: "uv_index", selector: sensor() },
        { name: "wind_speed", selector: sensor("wind_speed") },
      ],
    },
    {
      type: "grid",
      name: "",
      schema: [
        { name: "region", selector: select(lang, ["auto", "de", "eu", "ru", "us", "uk"]) },
        { name: "season", selector: select(lang, ["auto", "winter", "summer"]) },
      ],
    },
    { name: "layout", selector: select(lang, ["stacked", "target-left", "target-right"]) },
    {
      name: "display",
      type: "expandable",
      icon: "mdi:eye",
      schema: [
        {
          type: "grid",
          name: "",
          schema: [
            "show_target",
            "show_readings",
            "show_outdoor_readings",
            "show_recommendations",
            "show_dew_point",
            "show_feels_like",
            "show_status",
            "show_trend",
          ].map((name) => ({ name, default: true, selector: { boolean: {} } })),
        },
      ],
    },
    {
      name: "history",
      type: "expandable",
      icon: "mdi:chart-line",
      schema: [
        {
          type: "grid",
          name: "",
          schema: [
            { name: "show_history", default: true, selector: { boolean: {} } },
            { name: "history_expanded", selector: { boolean: {} } },
          ],
        },
        { name: "hours_to_show", selector: { number: { min: 1, max: 168, mode: "box" } } },
        { name: "entities", selector: { entity: { multiple: true } } },
      ],
    },
  ];
}

const DISPLAY_DEFAULTS = {
  show_target: true,
  show_readings: true,
  show_outdoor_readings: true,
  show_recommendations: true,
  show_dew_point: true,
  show_feels_like: true,
  show_status: true,
  show_trend: true,
};

@customElement("comfort-zone-card-editor")
export class ComfortZoneCardEditor extends LitElement {
  @property({ attribute: false }) public hass?: HomeAssistant;
  @state() private _config?: ComfortZoneCardConfig;

  public setConfig(config: ComfortZoneCardConfig): void {
    this._config = config;
  }

  private get _lang() {
    return this.hass?.locale?.language ?? this.hass?.language;
  }

  protected render() {
    if (!this.hass || !this._config) return nothing;
    const data = {
      region: "auto",
      season: "auto",
      layout: "stacked",
      ...this._config,
      display: { ...DISPLAY_DEFAULTS, ...this._config.display },
      history: { show_history: true, hours_to_show: 24, ...this._config.history },
    };
    return html`
      <ha-form
        .hass=${this.hass}
        .data=${data}
        .schema=${schema(this._lang)}
        .computeLabel=${(s: { name: string }) => te(this._lang, s.name)}
        @value-changed=${this._changed}
      ></ha-form>
    `;
  }

  private _changed(ev: CustomEvent) {
    ev.stopPropagation();
    const config = { ...ev.detail.value } as ComfortZoneCardConfig;
    this.dispatchEvent(new CustomEvent("config-changed", { detail: { config }, bubbles: true, composed: true }));
  }
}
