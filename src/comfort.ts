/**
 * Comfort calculation: regional indoor standards, outdoor (feels-like) comfort,
 * psychrometric helpers and recommendations. Pure functions, no DOM.
 * All temperatures are °C, wind speed is km/h.
 */

export type Season = "winter" | "summer";
export type Range = [number, number];

export interface ZoneSpec {
  /** Optimal ("comfortable") range — inner ring of the target. */
  optimal: Range;
  /** Acceptable range — outer ring of the target. */
  acceptable: Range;
}

export interface IndoorStandard {
  id: RegionId;
  /** Short reference shown in the editor / tooltip. */
  reference: string;
  temperature: Record<Season, ZoneSpec>;
  humidity: Record<Season, ZoneSpec>;
}

export type RegionId = "de" | "eu" | "ru" | "us" | "uk";

/**
 * Residential living rooms. Values are simplified from the referenced
 * standards / official recommendations to a single optimal & acceptable band.
 */
export const STANDARDS: Record<RegionId, IndoorStandard> = {
  // DIN EN 16798-1 (Kat. II, Wohnräume) + Umweltbundesamt recommendations (RH 40–60 %).
  de: {
    id: "de",
    reference: "DIN EN 16798-1 (Kat. II) / UBA",
    temperature: {
      winter: { optimal: [20, 23], acceptable: [18, 25] },
      summer: { optimal: [22, 26], acceptable: [20, 27] },
    },
    humidity: {
      winter: { optimal: [40, 60], acceptable: [30, 65] },
      summer: { optimal: [40, 60], acceptable: [30, 70] },
    },
  },
  // EN 16798-1 category II, generic EU.
  eu: {
    id: "eu",
    reference: "EN 16798-1 (Cat. II)",
    temperature: {
      winter: { optimal: [20, 24], acceptable: [19, 25] },
      summer: { optimal: [23, 26], acceptable: [22, 27] },
    },
    humidity: {
      winter: { optimal: [30, 60], acceptable: [25, 70] },
      summer: { optimal: [30, 60], acceptable: [25, 70] },
    },
  },
  // ГОСТ 30494-2011, жилая комната.
  ru: {
    id: "ru",
    reference: "ГОСТ 30494-2011",
    temperature: {
      winter: { optimal: [20, 22], acceptable: [18, 24] },
      summer: { optimal: [22, 25], acceptable: [20, 28] },
    },
    humidity: {
      winter: { optimal: [30, 45], acceptable: [25, 60] },
      summer: { optimal: [30, 60], acceptable: [25, 65] },
    },
  },
  // ANSI/ASHRAE 55 (typical clothing), EPA RH recommendation 30–50 (≤60).
  us: {
    id: "us",
    reference: "ASHRAE 55 / EPA",
    temperature: {
      winter: { optimal: [20, 23.5], acceptable: [19, 24.5] },
      summer: { optimal: [23, 26], acceptable: [22, 27] },
    },
    humidity: {
      winter: { optimal: [30, 50], acceptable: [25, 60] },
      summer: { optimal: [30, 60], acceptable: [25, 65] },
    },
  },
  // CIBSE Guide A (living rooms), WHO housing guideline (≥18 °C).
  uk: {
    id: "uk",
    reference: "CIBSE Guide A / WHO",
    temperature: {
      winter: { optimal: [20, 23], acceptable: [18, 25] },
      summer: { optimal: [23, 25], acceptable: [20, 28] },
    },
    humidity: {
      winter: { optimal: [40, 60], acceptable: [30, 70] },
      summer: { optimal: [40, 60], acceptable: [30, 70] },
    },
  },
};

/** Outdoor comfort is judged on the feels-like temperature, same for every region. */
export const OUTDOOR: { temperature: ZoneSpec; humidity: ZoneSpec } = {
  temperature: { optimal: [18, 24], acceptable: [10, 28] },
  humidity: { optimal: [30, 70], acceptable: [20, 85] },
};

const COUNTRY_REGION: Record<string, RegionId> = {
  DE: "de", AT: "de", CH: "de", LI: "de", LU: "de",
  RU: "ru", BY: "ru", KZ: "ru", KG: "ru", AM: "ru", UZ: "ru", TJ: "ru", MD: "ru", AZ: "ru", UA: "ru",
  US: "us", CA: "us", PR: "us",
  GB: "uk", IE: "uk",
};

/** Region from HA country code; falls back to Germany (Hannover) when unknown. */
export function regionFromCountry(country?: string | null): RegionId {
  if (!country) return "de";
  const c = country.toUpperCase();
  if (COUNTRY_REGION[c]) return COUNTRY_REGION[c];
  return EU_COUNTRIES.has(c) ? "eu" : "de";
}

const EU_COUNTRIES = new Set(
  "BE BG CZ DK EE ES FI FR GR HR HU IT LT LV MT NL NO PL PT RO SE SI SK CY IS".split(" "),
);

/** Season: outdoor temperature if known, otherwise month and hemisphere. */
export function detectSeason(date: Date, latitude?: number, outdoorTemp?: number): Season {
  if (outdoorTemp !== undefined && Number.isFinite(outdoorTemp)) {
    if (outdoorTemp >= 18) return "summer";
    if (outdoorTemp <= 12) return "winter";
  }
  const m = date.getMonth(); // 0..11
  const northSummer = m >= 4 && m <= 8; // May–Sep
  return (latitude ?? 52) < 0 ? (northSummer ? "winter" : "summer") : northSummer ? "summer" : "winter";
}

// ---------------------------------------------------------------- classification

/** -2 far below, -1 below optimal, 0 optimal, 1 above optimal, 2 far above. */
export type Level = -2 | -1 | 0 | 1 | 2;

export function classify(value: number, zone: ZoneSpec): Level {
  if (value < zone.acceptable[0]) return -2;
  if (value < zone.optimal[0]) return -1;
  if (value > zone.acceptable[1]) return 2;
  if (value > zone.optimal[1]) return 1;
  return 0;
}

export type ComfortStatus = "comfortable" | "acceptable" | "uncomfortable";

export function status(t: Level, h: Level): ComfortStatus {
  const worst = Math.max(Math.abs(t), Math.abs(h));
  return worst === 0 ? "comfortable" : worst === 1 ? "acceptable" : "uncomfortable";
}

/**
 * Position on the target as a unit vector-ish point in [-1, 1].
 * x: humidity (dry -1 … humid +1), y: temperature (cold -1 … hot +1).
 * |p| = R_OPT at the optimal border, R_ACC at the acceptable border.
 */
export const R_OPT = 0.45;
export const R_ACC = 0.8;

export function axisPosition(value: number, zone: ZoneSpec): number {
  const [o0, o1] = zone.optimal;
  const [a0, a1] = zone.acceptable;
  const mid = (o0 + o1) / 2;
  const halfOpt = (o1 - o0) / 2 || 1;
  if (value >= o0 && value <= o1) return ((value - mid) / halfOpt) * R_OPT;
  if (value > o1) {
    if (value <= a1) return R_OPT + ((value - o1) / (a1 - o1 || 1)) * (R_ACC - R_OPT);
    return Math.min(1, R_ACC + ((value - a1) / (a1 - o1 || 1)) * (R_ACC - R_OPT));
  }
  if (value >= a0) return -R_OPT - ((o0 - value) / (o0 - a0 || 1)) * (R_ACC - R_OPT);
  return Math.max(-1, -R_ACC - ((a0 - value) / (o0 - a0 || 1)) * (R_ACC - R_OPT));
}

export function targetPoint(temp: number, hum: number, tz: ZoneSpec, hz: ZoneSpec): { x: number; y: number } {
  const x = axisPosition(hum, hz);
  const y = axisPosition(temp, tz);
  // Radius = the worse of both axes, so the dot is inside a ring exactly when
  // both temperature and humidity are inside that band (matches the status).
  const d = Math.hypot(x, y);
  if (d === 0) return { x: 0, y: 0 };
  const r = Math.min(0.95, Math.max(Math.abs(x), Math.abs(y)));
  return { x: (x / d) * r, y: (y / d) * r };
}

// ---------------------------------------------------------------- psychrometrics

/** Dew point (Magnus formula), °C. */
export function dewPoint(t: number, rh: number): number {
  const a = 17.62;
  const b = 243.12;
  const g = Math.log(Math.max(rh, 0.1) / 100) + (a * t) / (b + t);
  return (b * g) / (a - g);
}

/** Absolute humidity, g/m³. */
export function absoluteHumidity(t: number, rh: number): number {
  const es = 6.112 * Math.exp((17.67 * t) / (t + 243.5));
  return (es * rh * 2.1674) / (273.15 + t);
}

/** Heat index (NOAA Rothfusz with adjustments), input/output °C. */
export function heatIndex(t: number, rh: number): number {
  const f = (t * 9) / 5 + 32;
  let hi = 0.5 * (f + 61 + (f - 68) * 1.2 + rh * 0.094);
  if ((hi + f) / 2 >= 80) {
    hi =
      -42.379 + 2.04901523 * f + 10.14333127 * rh - 0.22475541 * f * rh - 0.00683783 * f * f -
      0.05481717 * rh * rh + 0.00122874 * f * f * rh + 0.00085282 * f * rh * rh - 0.00000199 * f * f * rh * rh;
    if (rh < 13 && f >= 80 && f <= 112) hi -= ((13 - rh) / 4) * Math.sqrt((17 - Math.abs(f - 95)) / 17);
    else if (rh > 85 && f >= 80 && f <= 87) hi += ((rh - 85) / 10) * ((87 - f) / 5);
  }
  return ((hi - 32) * 5) / 9;
}

/** Wind chill (Environment Canada / NWS), wind km/h. */
export function windChill(t: number, windKmh: number): number {
  const v = Math.pow(windKmh, 0.16);
  return 13.12 + 0.6215 * t - 11.37 * v + 0.3965 * t * v;
}

/** Feels-like temperature: wind chill when cold & windy, heat index when hot, else air temperature. */
export function feelsLike(t: number, rh: number, windKmh?: number): number {
  if (t <= 10 && windKmh !== undefined && windKmh > 4.8) return windChill(t, windKmh);
  if (t >= 26.7) return Math.max(t, heatIndex(t, rh));
  return t;
}

// ---------------------------------------------------------------- recommendations

export type RecKey =
  | "all_good"
  | "heat_up"
  | "heat_down"
  | "cool_down"
  | "cool_ventilate"
  | "close_windows_day"
  | "humidify"
  | "dehumidify"
  | "ventilate"
  | "mold_risk"
  | "out_hat"
  | "out_warm_clothes"
  | "out_shade"
  | "out_sunscreen"
  | "out_drink"
  | "out_umbrella"
  | "out_wind";

export interface Climate {
  temperature: number;
  humidity: number;
}

export interface OutdoorClimate extends Partial<Climate> {
  feelsLike?: number;
  uvIndex?: number;
  windSpeed?: number;
  condition?: string;
}

export function indoorRecommendations(
  indoor: Climate,
  zones: { t: ZoneSpec; h: ZoneSpec },
  outdoor?: OutdoorClimate,
): RecKey[] {
  const recs: RecKey[] = [];
  const t = classify(indoor.temperature, zones.t);
  const h = classify(indoor.humidity, zones.h);
  const hasOut = outdoor?.temperature !== undefined && outdoor?.humidity !== undefined;
  const absIn = absoluteHumidity(indoor.temperature, indoor.humidity);
  const absOut = hasOut ? absoluteHumidity(outdoor!.temperature!, outdoor!.humidity!) : undefined;

  const coldOutside = hasOut && outdoor!.temperature! < 10;
  if (t > 0 && coldOutside && h <= 0) {
    // Heating season: airing would dry the room further — just turn the heating down.
    recs.push("heat_down");
  } else if (t > 0) {
    if (hasOut && outdoor!.temperature! < indoor.temperature - 2 && (absOut ?? 99) <= absIn + 1) recs.push("cool_ventilate");
    else if (hasOut && outdoor!.temperature! >= indoor.temperature) recs.push("close_windows_day", "cool_down");
    else recs.push("cool_down");
  } else if (t < 0) {
    recs.push("heat_up");
  }

  if (h > 0) {
    if (absOut !== undefined && absOut < absIn - 1 && (t >= 0 || outdoor!.temperature! >= indoor.temperature - 10)) recs.push("ventilate");
    else recs.push("dehumidify");
  } else if (h < 0) {
    recs.push("humidify");
  }

  if (indoor.humidity >= 70 || dewPoint(indoor.temperature, indoor.humidity) >= indoor.temperature - 3) {
    if (!recs.includes("mold_risk")) recs.push("mold_risk");
  }

  return recs.length ? [...new Set(recs)] : ["all_good"];
}

const RAIN = new Set(["rainy", "pouring", "lightning-rainy", "hail", "snowy-rainy"]);

export function outdoorRecommendations(o: OutdoorClimate): RecKey[] {
  const recs: RecKey[] = [];
  const fl = o.feelsLike ?? o.temperature;
  if (fl !== undefined) {
    if (fl <= 0) recs.push("out_hat");
    else if (fl < 10) recs.push("out_warm_clothes");
    if (fl >= 28) recs.push("out_drink");
  }
  const uv = o.uvIndex;
  if (uv !== undefined) {
    if (uv >= 6 || (fl !== undefined && fl >= 30)) recs.push("out_shade");
    if (uv >= 3) recs.push("out_sunscreen");
  } else if (fl !== undefined && fl >= 30) {
    recs.push("out_shade");
  }
  if (o.condition && RAIN.has(o.condition)) recs.push("out_umbrella");
  if (o.windSpeed !== undefined && o.windSpeed >= 40) recs.push("out_wind");
  return recs;
}
