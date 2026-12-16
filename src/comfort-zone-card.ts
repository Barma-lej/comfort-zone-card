import { LitElement, html, nothing, svg, type PropertyValues, type TemplateResult } from "lit";
import { customElement, property, state } from "lit/decorators.js";
import {
  OUTDOOR,
  R_ACC,
  R_OPT,
  STANDARDS,
  classify,
  detectSeason,
  dewPoint,
  feelsLike,
  indoorRecommendations,
  outdoorRecommendations,
  regionFromCountry,
  status,
  type Level,
  targetPoint,
  type ComfortStatus,
  type OutdoorClimate,
  type RecKey,
  type RegionId,
  type Season,
  type ZoneSpec,
} from "./comfort";
import { describe, t } from "./i18n";
import { cardStyles } from "./styles";
import type { ComfortZoneCardConfig, HassEntity, HomeAssistant } from "./types";
import "./editor";

const VERSION = "0.3.0";

console.info(`%c COMFORT-ZONE-CARD %c ${VERSION} `, "color:#fff;background:#4caf50;font-weight:700", "color:#4caf50;background:#fff");

window.customCards = window.customCards ?? [];
window.customCards.push({
  type: "comfort-zone-card",
  name: "Comfort Zone Card",
  description: "Temperature & humidity comfort zone with target, readings, recommendations and history",
  preview: true,
  documentationURL: "https://github.com/Barma-lej/comfort-zone-card",
});

interface Reading {
  value: number; // °C for temperatures
  entity?: string;
}

interface RoomState {
  /** Position in the config, used for the number and colour. */
  index: number;
  name: string;
  t: Reading;
  h: Reading;
  status: ComfortStatus;
  levels: [Level, Level];
  dew: number;
  recs: RecKey[];
}

/** Room markers: distinct from the status colours and the outdoor blue. */
const ROOM_COLORS = ["#ffffff", "#ce93d8", "#ffd54f", "#f48fb1", "#80cbc4", "#bcaaa4", "#9fa8da", "#e6ee9c"];

interface MissingRoom {
  index: number;
  name: string;
  entity?: string;
}

/** Change over the last hour that counts as a trend. */
const TREND_THRESHOLD = { temperature: 0.5, humidity: 3 };
const TREND_REFRESH_MS = 10 * 60 * 1000;

interface Snapshot {
  rooms: RoomState[];
  missingRooms: MissingRoom[];
  unit: "°C" | "°F";
  region: RegionId;
  season: Season;
  indoor?: { t: Reading; h: Reading; status: ComfortStatus; levels: [Level, Level]; dew: number };
  outdoor?: {
    t?: Reading;
    h?: Reading;
    feels?: number;
    uv?: number;
    wind?: number;
    condition?: string;
    status?: ComfortStatus;
    levels?: [Level, Level];
  };
  recs: RecKey[];
  zones: { t: ZoneSpec; h: ZoneSpec };
}

const num = (s?: string | number | null): number | undefined => {
  if (s === undefined || s === null || s === "") return undefined;
  const n = typeof s === "number" ? s : parseFloat(s);
  return Number.isFinite(n) ? n : undefined;
};

const toC = (v: number, unit?: string) => (unit && /F/i.test(unit) ? ((v - 32) * 5) / 9 : v);
const fromC = (v: number, unit: string) => (unit === "°F" ? (v * 9) / 5 + 32 : v);

function toKmh(v: number, unit?: string): number {
  switch ((unit ?? "km/h").toLowerCase()) {
    case "m/s": return v * 3.6;
    case "mph": return v * 1.609344;
    case "kn": case "kt": return v * 1.852;
    case "ft/s": return v * 1.09728;
    default: return v;
  }
}

@customElement("comfort-zone-card")
export class ComfortZoneCard extends LitElement {
  @property({ attribute: false }) public hass?: HomeAssistant;
  @state() private _config?: ComfortZoneCardConfig;
  @state() private _historyOpen = false;
  private _historyCard?: HTMLElement & { hass?: HomeAssistant };

  static styles = cardStyles;

  static getConfigElement() {
    return document.createElement("comfort-zone-card-editor");
  }

  static getStubConfig(hass: HomeAssistant): Partial<ComfortZoneCardConfig> {
    const ids = Object.keys(hass?.states ?? {});
    const byClass = (cls: string) =>
      ids.find((id) => id.startsWith("sensor.") && hass.states[id].attributes.device_class === cls);
    return {
      indoor: { temperature: byClass("temperature"), humidity: byClass("humidity") },
      outdoor: { weather: ids.find((id) => id.startsWith("weather.")) },
    };
  }

  public setConfig(config: ComfortZoneCardConfig): void {
    if (!config) throw new Error("Invalid configuration");
    this._config = { layout: "stacked", region: "auto", season: "auto", ...config };
    this._historyOpen = !!config.history?.history_expanded;
    this._historyCard = undefined;
    this._trendFetchedAt = 0;
  }

  public getCardSize(): number {
    return this._historyOpen ? 10 : 6;
  }

  public getGridOptions() {
    return { columns: 6, min_columns: 4, rows: "auto" };
  }

  private get _lang() {
    return this.hass?.locale?.language ?? this.hass?.language;
  }

  private _display(key: keyof NonNullable<ComfortZoneCardConfig["display"]>, def = true): boolean {
    return this._config?.display?.[key] ?? def;
  }

  // ------------------------------------------------------------ data

  private _entity(id?: string): HassEntity | undefined {
    return id ? this.hass?.states[id] : undefined;
  }

  private _snapshot(): Snapshot {
    const hass = this.hass!;
    const cfg = this._config!;
    const ti = this._entity(cfg.indoor?.temperature);
    const hi = this._entity(cfg.indoor?.humidity);
    const w = this._entity(cfg.outdoor?.weather);
    const to = this._entity(cfg.outdoor?.temperature);
    const ho = this._entity(cfg.outdoor?.humidity);
    const uvE = this._entity(cfg.outdoor?.uv_index);
    const wsE = this._entity(cfg.outdoor?.wind_speed);

    const sysUnit = hass.config.unit_system?.temperature;
    const firstRoomT = this._entity(cfg.rooms?.[0]?.temperature);
    const unit: "°C" | "°F" = /F/i.test(ti?.attributes.unit_of_measurement ?? firstRoomT?.attributes.unit_of_measurement ?? to?.attributes.unit_of_measurement ?? sysUnit ?? "°C") ? "°F" : "°C";

    // Outdoor: dedicated sensors win over weather attributes.
    const oT = num(to?.state) !== undefined
      ? toC(num(to!.state)!, to!.attributes.unit_of_measurement)
      : num(w?.attributes.temperature) !== undefined
        ? toC(num(w!.attributes.temperature)!, w!.attributes.temperature_unit ?? sysUnit)
        : undefined;
    const oH = num(ho?.state) ?? num(w?.attributes.humidity);
    const wind = num(wsE?.state) !== undefined
      ? toKmh(num(wsE!.state)!, wsE!.attributes.unit_of_measurement)
      : num(w?.attributes.wind_speed) !== undefined
        ? toKmh(num(w!.attributes.wind_speed)!, w!.attributes.wind_speed_unit)
        : undefined;
    const uv = num(uvE?.state) ?? num(w?.attributes.uv_index);
    const apparent = to ? undefined : num(w?.attributes.apparent_temperature);
    const feels = oT === undefined
      ? undefined
      : apparent !== undefined
        ? toC(apparent, w!.attributes.temperature_unit ?? sysUnit)
        : feelsLike(oT, oH ?? 50, wind);

    const region: RegionId = cfg.region && cfg.region !== "auto" ? cfg.region : regionFromCountry(hass.config.country);
    const season: Season = cfg.season && cfg.season !== "auto" ? cfg.season : detectSeason(new Date(), hass.config.latitude, oT);
    const std = STANDARDS[region];
    const zones = { t: std.temperature[season], h: std.humidity[season] };

    const snap: Snapshot = { unit, region, season, zones, recs: [], rooms: [], missingRooms: [] };

    const iT = num(ti?.state);
    const iH = num(hi?.state);
    if (iT !== undefined && iH !== undefined) {
      const tc = toC(iT, ti!.attributes.unit_of_measurement);
      snap.indoor = {
        t: { value: tc, entity: ti!.entity_id },
        h: { value: iH, entity: hi!.entity_id },
        status: status(classify(tc, zones.t), classify(iH, zones.h)),
        levels: [classify(tc, zones.t), classify(iH, zones.h)],
        dew: dewPoint(tc, iH),
      };
    }

    const out: OutdoorClimate = { temperature: oT, humidity: oH, feelsLike: feels, uvIndex: uv, windSpeed: wind, condition: w?.state };
    if (oT !== undefined || oH !== undefined) {
      snap.outdoor = {
        t: oT !== undefined ? { value: oT, entity: to?.entity_id ?? w?.entity_id } : undefined,
        h: oH !== undefined ? { value: oH, entity: ho?.entity_id ?? w?.entity_id } : undefined,
        feels,
        uv,
        wind,
        condition: w?.state,
        status: feels !== undefined && oH !== undefined
          ? status(classify(feels, OUTDOOR.temperature), classify(oH, OUTDOOR.humidity))
          : undefined,
        levels: feels !== undefined && oH !== undefined
          ? [classify(feels, OUTDOOR.temperature), classify(oH, OUTDOOR.humidity)]
          : undefined,
      };
    }

    if (this._multiRoom) {
      for (const [idx, room] of (cfg.rooms ?? []).entries()) {
        const te = this._entity(room.temperature);
        const he = this._entity(room.humidity);
        const rt = num(te?.state);
        const rh = num(he?.state);
        const name = room.name || te?.attributes.friendly_name || he?.attributes.friendly_name || `#${idx + 1}`;
        if (rt === undefined || rh === undefined) {
          snap.missingRooms.push({ index: idx, name, entity: rt === undefined ? room.temperature : room.humidity });
          continue;
        }
        const tc = toC(rt, te!.attributes.unit_of_measurement);
        const levels: [Level, Level] = [classify(tc, zones.t), classify(rh, zones.h)];
        snap.rooms.push({
          index: idx,
          name,
          t: { value: tc, entity: te!.entity_id },
          h: { value: rh, entity: he!.entity_id },
          status: status(...levels),
          levels,
          dew: dewPoint(tc, rh),
          recs: indoorRecommendations({ temperature: tc, humidity: rh }, zones, out).filter((r) => r !== "all_good"),
        });
      }
    }

    if (snap.indoor && !this._multiRoom) {
      snap.recs.push(...indoorRecommendations({ temperature: snap.indoor.t.value, humidity: snap.indoor.h.value }, zones, out));
    }
    if (snap.outdoor) snap.recs.push(...outdoorRecommendations(out));
    return snap;
  }

  /** Several rooms on one card: one target, one row per room, shared outdoor block. */
  private get _multiRoom(): boolean {
    return !!this._config?.rooms?.length;
  }

  /** No indoor sensors configured: the card shows the outdoor climate as its main subject. */
  private get _outdoorOnly(): boolean {
    return !this._multiRoom && !this._config?.indoor?.temperature && !this._config?.indoor?.humidity;
  }

  // ------------------------------------------------------------ render

  protected render() {
    if (!this._config || !this.hass) return nothing;
    const snap = this._snapshot();
    const lang = this._lang;
    const showTarget = this._display("show_target");
    const showReadings = this._display("show_readings");
    const layout = showTarget && showReadings ? this._config.layout ?? "stacked" : "stacked";
    const main = this._outdoorOnly ? snap.outdoor : snap.indoor;
    const multi = this._multiRoom;
    const worst: ComfortStatus | undefined = snap.rooms.length
      ? snap.rooms.some((r) => r.status === "uncomfortable")
        ? "uncomfortable"
        : snap.rooms.some((r) => r.status === "acceptable") ? "acceptable" : "comfortable"
      : undefined;

    return html`
      <ha-card>
        <div class="header">
          <div class="name">${this._config.name ?? t(lang, "title")}</div>
          ${multi
            ? this._display("show_status") && worst
              ? html`<div class="status ${worst}">${t(lang, worst === "comfortable" ? "comfortable" : "not_everywhere")}</div>`
              : nothing
            : this._display("show_status") && main?.levels
              ? html`<div class="status ${main.status}">${describe(lang, main.levels)}</div>`
              : nothing}
        </div>
        ${(multi ? !snap.rooms.length : !main?.levels) ? html`<div class="warning">${t(lang, "unavailable")}</div>` : nothing}
        <div class="body layout-${layout}">
          ${showTarget ? html`<div class="target">${this._renderTarget(snap)}</div>` : nothing}
          ${showReadings ? html`<div class="readings">${multi ? this._renderRooms(snap) : this._renderReadings(snap)}</div>` : nothing}
        </div>
        ${this._display("show_recommendations") ? this._renderRecs(snap) : nothing}
        ${this._renderHistory()}
      </ha-card>
    `;
  }

  private _renderTarget(snap: Snapshot): TemplateResult {
    const lang = this._lang;
    const C = 145;
    const M = 100;
    const P = 78;
    const pt = (p: { x: number; y: number }) => ({ cx: C + p.x * P, cy: M - p.y * P });
    const indoor = snap.indoor && !this._multiRoom ? pt(targetPoint(snap.indoor.t.value, snap.indoor.h.value, snap.zones.t, snap.zones.h)) : undefined;
    const o = snap.outdoor;
    const outdoor = o?.feels !== undefined && o.h
      ? pt(targetPoint(o.feels, o.h.value, OUTDOOR.temperature, OUTDOOR.humidity))
      : undefined;

    return html`
      <svg viewBox="0 0 290 200" role="img" aria-label=${(this._outdoorOnly ? o?.levels : snap.indoor?.levels) ? describe(lang, (this._outdoorOnly ? o!.levels : snap.indoor!.levels)!) : t(lang, "unavailable")}>
        <circle class="ring outer" cx=${C} cy=${M} r=${P} />
        <circle class="ring acceptable" cx=${C} cy=${M} r=${P * R_ACC} />
        <circle class="ring optimal" cx=${C} cy=${M} r=${P * R_OPT} />
        <line class="axis" x1=${C - P} y1=${M} x2=${C + P} y2=${M} />
        <line class="axis" x1=${C} y1=${M - P} x2=${C} y2=${M + P} />
        <text class="label" x=${C} y=${M - P - 8} text-anchor="middle">${t(lang, "hot")}</text>
        <text class="label" x=${C} y=${M + P + 18} text-anchor="middle">${t(lang, "cold")}</text>
        <text class="label" x=${C - P - 6} y=${M + 4.5} text-anchor="end">${t(lang, "dry")}</text>
        <text class="label" x=${C + P + 6} y=${M + 4.5} text-anchor="start">${t(lang, "humid")}</text>
        ${outdoor
          ? svg`<g class="dot outdoor ${o?.status ?? ""}" style="transform: translate(${outdoor.cx}px, ${outdoor.cy}px)">
                  <title>${t(lang, "outdoor")}</title>
                  <circle r="7" />
                  <circle class="core" r="2.5" />
                </g>`
          : nothing}
        ${snap.rooms.map((r) => {
          const i = r.index;
          const p = pt(targetPoint(r.t.value, r.h.value, snap.zones.t, snap.zones.h));
          return svg`<g class="dot room-dot" style="transform: translate(${p.cx}px, ${p.cy}px)">
                  <title>${r.name}</title>
                  <circle r="7.5" style="fill: ${ROOM_COLORS[i % ROOM_COLORS.length]}" />
                  <text text-anchor="middle" y="3.3">${i + 1}</text>
                </g>`;
        })}
        ${indoor && !this._multiRoom
          ? svg`<g class="dot indoor" style="transform: translate(${indoor.cx}px, ${indoor.cy}px)">
                  <title>${t(lang, "indoor")}</title>
                  <circle r="8" />
                </g>`
          : nothing}
      </svg>
      ${outdoor && indoor && !this._multiRoom
        ? html`<div class="legend">
            <span><i class="lg indoor"></i>${t(lang, "indoor")}</span>
            <span><i class="lg outdoor"></i>${t(lang, "outdoor")}</span>
          </div>`
        : nothing}
    `;
  }

  private _fmtT(v: number, unit: string) {
    return fromC(v, unit).toFixed(1);
  }

  private _renderReadings(snap: Snapshot): TemplateResult {
    const lang = this._lang;
    const u = snap.unit;
    const i = snap.indoor;
    const o = snap.outdoor;
    const extras = (items: Array<[string, string | undefined]>) => {
      const list = items.filter(([, v]) => v !== undefined);
      return list.length
        ? html`<div class="extras">${list.map(([k, v]) => html`<span><span class="k">${t(lang, k)}</span> ${v}</span>`)}</div>`
        : nothing;
    };
    if (this._outdoorOnly) {
      if (!o) return html``;
      return html`
        <div class="main">
          ${o.t ? html`<div class="reading" title=${t(lang, "temperature")} @click=${() => this._moreInfo(o.t!.entity)}>
                <div class="value">${this._fmtT(o.t.value, u)}<span class="unit">${u}</span>${this._trend(o.t.entity, o.t.value, "temperature")}</div>
              </div>` : nothing}
          ${o.h ? html`<div class="reading" title=${t(lang, "humidity")} @click=${() => this._moreInfo(o.h!.entity)}>
                <div class="value">${Math.round(o.h.value)}<span class="unit">%</span>${this._trend(o.h.entity, o.h.value, "humidity")}</div>
              </div>` : nothing}
        </div>
        ${extras([
          ["feels_like", this._display("show_feels_like") && o.feels !== undefined ? `${this._fmtT(o.feels, u)} ${u}` : undefined],
          ["dew_point", this._display("show_dew_point") && o.t && o.h ? `${this._fmtT(dewPoint(o.t.value, o.h.value), u)} ${u}` : undefined],
          ["uv_index", o.uv !== undefined ? String(Math.round(o.uv)) : undefined],
        ])}
      `;
    }
    return html`
      ${i
        ? html`<div class="main">
              <div class="reading" title=${t(lang, "temperature")} @click=${() => this._moreInfo(i.t.entity)}>
                <div class="value">${this._fmtT(i.t.value, u)}<span class="unit">${u}</span>${this._trend(i.t.entity, i.t.value, "temperature")}</div>
              </div>
              <div class="reading" title=${t(lang, "humidity")} @click=${() => this._moreInfo(i.h.entity)}>
                <div class="value">${Math.round(i.h.value)}<span class="unit">%</span>${this._trend(i.h.entity, i.h.value, "humidity")}</div>
              </div>
            </div>
            ${extras([["dew_point", this._display("show_dew_point") ? `${this._fmtT(i.dew, u)} ${u}` : undefined]])}`
        : nothing}
      ${o && this._display("show_outdoor_readings")
        ? html`<div class="outdoor-row">
            <span class="k">${t(lang, "outdoor")}</span>
            ${o.t ? html`<span class="v" @click=${() => this._moreInfo(o.t!.entity)}>${this._fmtT(o.t.value, u)} ${u}</span>` : nothing}
            ${o.h ? html`<span class="v" @click=${() => this._moreInfo(o.h!.entity)}>${Math.round(o.h.value)} %</span>` : nothing}
            ${o.status ? html`<span class="chip ${o.status}">${describe(lang, o.levels!)}</span>` : nothing}
          </div>
          ${extras([
            ["feels_like", this._display("show_feels_like") && o.feels !== undefined ? `${this._fmtT(o.feels, u)} ${u}` : undefined],
            ["dew_point", this._display("show_dew_point") && o.t && o.h ? `${this._fmtT(dewPoint(o.t.value, o.h.value), u)} ${u}` : undefined],
            ["uv_index", o.uv !== undefined ? String(Math.round(o.uv)) : undefined],
          ])}`
        : nothing}
    `;
  }

  private _renderRooms(snap: Snapshot): TemplateResult {
    const lang = this._lang;
    const u = snap.unit;
    return html`
      <div class="rooms">
        ${[...snap.rooms, ...snap.missingRooms]
          .sort((a, b) => a.index - b.index)
          .map((r) => {
            const i = r.index;
            const badge = html`<span class="badge" style="background: ${ROOM_COLORS[i % ROOM_COLORS.length]}">${i + 1}</span>`;
            const name = html`<span class="room-name link" title=${r.name} @click=${() => this._openRoom(i)}>${r.name}</span>`;
            if (!("t" in r)) {
              return html`<div class="room missing">
                ${badge}${name}
                <span class="v" @click=${() => this._moreInfo(r.entity)}>—</span><span class="v">—</span>
                <span class="chip unavailable">${t(lang, "unavailable")}</span>
              </div>`;
            }
            return html`<div class="room">
              ${badge}${name}
              <span class="v" @click=${() => this._moreInfo(r.t.entity)}>${this._fmtT(r.t.value, u)}<span class="u">${u}</span>${this._trend(r.t.entity, r.t.value, "temperature")}</span>
              <span class="v" @click=${() => this._moreInfo(r.h.entity)}>${Math.round(r.h.value)}<span class="u">%</span>${this._trend(r.h.entity, r.h.value, "humidity")}</span>
              ${this._display("show_status") ? html`<span class="chip ${r.status}">${describe(lang, r.levels)}</span>` : nothing}
            </div>`;
          })}
        ${this._renderOutdoorRoomRow(snap)}
      </div>
    `;
  }

  /** Outdoor as one more row of the rooms list, same format as a room. */
  private _renderOutdoorRoomRow(snap: Snapshot) {
    const o = snap.outdoor;
    if (!o || !this._display("show_outdoor_readings")) return nothing;
    const lang = this._lang;
    const u = snap.unit;
    const extras = [
      ["feels_like", this._display("show_feels_like") && o.feels !== undefined ? `${this._fmtT(o.feels, u)} ${u}` : undefined],
      ["dew_point", this._display("show_dew_point") && o.t && o.h ? `${this._fmtT(dewPoint(o.t.value, o.h.value), u)} ${u}` : undefined],
      ["uv_index", o.uv !== undefined ? String(Math.round(o.uv)) : undefined],
    ].filter(([, v]) => v !== undefined);
    return html`<div class="room outdoor">
      <span class="badge outdoor-badge" title=${t(lang, "outdoor")}></span>
      <span class="room-name">${t(lang, "outdoor")}</span>
      ${o.t ? html`<span class="v" @click=${() => this._moreInfo(o.t!.entity)}>${this._fmtT(o.t.value, u)}<span class="u">${u}</span>${this._trend(o.t.entity, o.t.value, "temperature")}</span>` : html`<span></span>`}
      ${o.h ? html`<span class="v" @click=${() => this._moreInfo(o.h!.entity)}>${Math.round(o.h.value)}<span class="u">%</span>${this._trend(o.h.entity, o.h.value, "humidity")}</span>` : html`<span></span>`}
      ${this._display("show_status") && o.status ? html`<span class="chip ${o.status}">${describe(lang, o.levels!)}</span>` : nothing}
      ${extras.length
        ? html`<span class="room-extras">${extras.map(([k, v]) => html`<span><span class="k">${t(lang, k!)}</span> ${v}</span>`)}</span>`
        : nothing}
    </div>`;
  }

  private _renderRecs(snap: Snapshot) {
    if (this._multiRoom) return this._renderRoomRecs(snap);
    if (!snap.recs.length) return nothing;
    const lang = this._lang;
    return html`<ul class="recs">
      ${snap.recs.map((r) => {
        const out = r.startsWith("out_");
        return html`<li class=${out ? "out" : r === "all_good" ? "ok" : r === "mold_risk" ? "warn" : ""}>${out && !this._outdoorOnly ? html`<b>${t(lang, "outdoor")}:</b> ` : nothing}${t(lang, r)}</li>`;
      })}
    </ul>`;
  }

  private _renderRoomRecs(snap: Snapshot) {
    const lang = this._lang;
    const items: TemplateResult[] = [];
    for (const r of snap.rooms) {
      for (const rec of r.recs) {
        items.push(html`<li class=${rec === "mold_risk" ? "warn" : ""}><b>${r.name}:</b> ${t(lang, rec)}</li>`);
      }
    }
    if (!items.length && snap.rooms.length) items.push(html`<li class="ok">${t(lang, "all_good")}</li>`);
    if (snap.outdoor) {
      const o = snap.outdoor;
      for (const rec of outdoorRecommendations({
        temperature: o.t?.value, humidity: o.h?.value, feelsLike: o.feels, uvIndex: o.uv, windSpeed: o.wind, condition: o.condition,
      })) {
        items.push(html`<li class="out"><b>${t(lang, "outdoor")}:</b> ${t(lang, rec)}</li>`);
      }
    }
    return items.length ? html`<ul class="recs">${items}</ul>` : nothing;
  }

  // ------------------------------------------------------------ history

  private _historyEntities(): string[] {
    const cfg = this._config!;
    if (cfg.history?.entities?.length) return cfg.history.entities;
    // Every configured sensor, indoor and outdoor. HA groups them by unit,
    // so indoor and outdoor temperature end up on the same graph.
    const src = [
      ...(this._multiRoom ? (cfg.rooms ?? []).map((r) => r.temperature) : []),
      cfg.indoor?.temperature,
      cfg.outdoor?.temperature,
      ...(this._multiRoom ? (cfg.rooms ?? []).map((r) => r.humidity) : []),
      cfg.indoor?.humidity,
      cfg.outdoor?.humidity,
      cfg.outdoor?.uv_index,
      cfg.outdoor?.wind_speed,
    ];
    return [...new Set(src.filter((e): e is string => !!e))];
  }

  private _renderHistory() {
    if (this._config?.history?.show_history === false || !this._historyEntities().length) return nothing;
    const lang = this._lang;
    return html`
      <div class="history">
        <button class="toggle" @click=${this._toggleHistory} aria-expanded=${this._historyOpen}>
          <span>${t(lang, this._historyOpen ? "hide_history" : "show_history")}</span>
          <ha-icon icon=${this._historyOpen ? "mdi:chevron-up" : "mdi:chevron-down"}></ha-icon>
        </button>
        ${this._historyOpen ? html`<div class="graph">${this._historyCard ?? nothing}</div>` : nothing}
      </div>
    `;
  }

  private _toggleHistory() {
    this._historyOpen = !this._historyOpen;
  }

  private async _ensureHistoryCard() {
    if (this._historyCard || !window.loadCardHelpers) return;
    const helpers = await window.loadCardHelpers();
    const card = helpers.createCardElement({
      type: "history-graph",
      entities: this._historyEntities(),
      hours_to_show: this._config?.history?.hours_to_show ?? 24,
    });
    card.hass = this.hass;
    this._historyCard = card;
    this.requestUpdate();
  }

  protected updated(changed: PropertyValues) {
    if (changed.has("hass") && this._display("show_trend") && Date.now() - this._trendFetchedAt > TREND_REFRESH_MS) {
      void this._loadTrends();
    }
    if (this._historyOpen) {
      if (!this._historyCard) void this._ensureHistoryCard();
      else if (changed.has("hass")) this._historyCard.hass = this.hass;
    }
  }

  // ------------------------------------------------------------ trends

  /** Value of each sensor one hour ago (°C for temperatures), from the recorder. */
  private _trendBase: Record<string, number> = {};
  private _trendFetchedAt = 0;
  private _trendLoading = false;

  private _trendEntities(): string[] {
    const cfg = this._config!;
    const ids = [
      cfg.indoor?.temperature, cfg.indoor?.humidity,
      ...(cfg.rooms ?? []).flatMap((r) => [r.temperature, r.humidity]),
      cfg.outdoor?.temperature, cfg.outdoor?.humidity,
    ];
    // Only numeric sensors have a usable history (weather entities don't).
    return [...new Set(ids.filter((e): e is string => !!e && e.startsWith("sensor.")))];
  }

  private async _loadTrends() {
    if (!this.hass?.callWS || this._trendLoading) return;
    const ids = this._trendEntities();
    if (!ids.length) return;
    this._trendLoading = true;
    try {
      const start = new Date(Date.now() - 60 * 60 * 1000).toISOString();
      const res = await this.hass.callWS<Record<string, Array<{ s: string }>>>({
        type: "history/history_during_period",
        start_time: start,
        entity_ids: ids,
        minimal_response: true,
        no_attributes: true,
        significant_changes_only: false,
      });
      const base: Record<string, number> = {};
      for (const id of ids) {
        // The first entry is the state at the start of the period, i.e. one hour ago.
        const v = num(res?.[id]?.find((e) => num(e.s) !== undefined)?.s);
        if (v !== undefined) base[id] = toC(v, this.hass.states[id]?.attributes.unit_of_measurement);
      }
      this._trendBase = base;
      this._trendFetchedAt = Date.now();
      this.requestUpdate();
    } catch {
      this._trendFetchedAt = Date.now(); // no recorder or no permission: try again later
    } finally {
      this._trendLoading = false;
    }
  }

  private _trend(entity: string | undefined, current: number, kind: "temperature" | "humidity") {
    if (!entity || !this._display("show_trend")) return nothing;
    const past = this._trendBase[entity];
    if (past === undefined) return nothing;
    const diff = current - past;
    if (Math.abs(diff) < TREND_THRESHOLD[kind]) return nothing;
    const u = kind === "humidity" ? "%" : /F/i.test(this.hass?.states[entity]?.attributes.unit_of_measurement ?? "") ? "°F" : "°C";
    const shown = kind === "humidity" ? Math.round(diff) : (u === "°F" ? diff * 1.8 : diff).toFixed(1);
    return html`<span class="trend ${diff > 0 ? "up" : "down"}" title=${`${diff > 0 ? "+" : ""}${shown} ${u} / 1 h`}>${diff > 0 ? "↑" : "↓"}</span>`;
  }

  // ------------------------------------------------------------ navigation

  /** Room name click: navigation_path, else the room's area, else the sensor's more-info. */
  private _openRoom(index: number) {
    const room = this._config?.rooms?.[index];
    if (!room) return;
    const path = room.navigation_path ?? (this._roomArea(room) ? `/config/areas/area/${this._roomArea(room)}` : undefined);
    if (!path) {
      this._moreInfo(room.temperature);
      return;
    }
    history.pushState(null, "", path);
    window.dispatchEvent(new CustomEvent("location-changed", { detail: { replace: false } }));
  }

  private _roomArea(room: { area?: string; temperature: string; humidity: string }): string | undefined {
    if (room.area) return room.area;
    for (const id of [room.temperature, room.humidity]) {
      const e = this.hass?.entities?.[id];
      const area = e?.area_id ?? (e?.device_id ? this.hass?.devices?.[e.device_id]?.area_id : undefined);
      if (area) return area;
    }
    return undefined;
  }

  private _moreInfo(entityId?: string) {
    if (!entityId) return;
    this.dispatchEvent(new CustomEvent("hass-more-info", { detail: { entityId }, bubbles: true, composed: true }));
  }
}

declare global {
  interface HTMLElementTagNameMap {
    "comfort-zone-card": ComfortZoneCard;
  }
}
