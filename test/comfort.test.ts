import { describe, expect, it } from "vitest";
import {
  STANDARDS, OUTDOOR, R_ACC, R_OPT, absoluteHumidity, axisPosition, classify, detectSeason, dewPoint,
  feelsLike, heatIndex, indoorRecommendations, outdoorRecommendations, regionFromCountry, status, targetPoint, windChill,
} from "../src/comfort";

const de = { t: STANDARDS.de.temperature.winter, h: STANDARDS.de.humidity.winter };

describe("region", () => {
  it("maps countries and falls back to Germany", () => {
    expect(regionFromCountry("DE")).toBe("de");
    expect(regionFromCountry("ru")).toBe("ru");
    expect(regionFromCountry("US")).toBe("us");
    expect(regionFromCountry("FR")).toBe("eu");
    expect(regionFromCountry(undefined)).toBe("de");
    expect(regionFromCountry("JP")).toBe("de");
  });
});

describe("season", () => {
  it("uses outdoor temperature first, then month/hemisphere", () => {
    expect(detectSeason(new Date(2026, 0, 10), 52)).toBe("winter");
    expect(detectSeason(new Date(2026, 6, 10), 52)).toBe("summer");
    expect(detectSeason(new Date(2026, 6, 10), -33)).toBe("winter");
    expect(detectSeason(new Date(2026, 0, 10), 52, 25)).toBe("summer");
  });
});

describe("classification & target", () => {
  it("classifies", () => {
    expect(classify(21.5, de.t)).toBe(0);
    expect(classify(24, de.t)).toBe(1);
    expect(classify(17, de.t)).toBe(-2);
    expect(status(0, 0)).toBe("comfortable");
    expect(status(1, 0)).toBe("acceptable");
    expect(status(0, -2)).toBe("uncomfortable");
  });
  it("maps ring borders to ring radii", () => {
    expect(axisPosition(23, de.t)).toBeCloseTo(R_OPT);
    expect(axisPosition(20, de.t)).toBeCloseTo(-R_OPT);
    expect(axisPosition(25, de.t)).toBeCloseTo(R_ACC);
    expect(axisPosition(18, de.t)).toBeCloseTo(-R_ACC);
    expect(axisPosition(60, de.h)).toBeCloseTo(R_OPT);
    expect(axisPosition(-50, de.t)).toBe(-1);
  });
  it("keeps the dot inside the target", () => {
    const p = targetPoint(40, 99, de.t, de.h);
    expect(Math.hypot(p.x, p.y)).toBeLessThanOrEqual(0.95 + 1e-9);
    expect(p.x).toBeGreaterThan(0);
    expect(p.y).toBeGreaterThan(0);
  });
});

describe("psychrometrics", () => {
  it("dew point", () => {
    expect(dewPoint(20, 50)).toBeCloseTo(9.3, 1);
    expect(dewPoint(25, 100)).toBeCloseTo(25, 1);
  });
  it("absolute humidity", () => {
    expect(absoluteHumidity(20, 50)).toBeCloseTo(8.6, 1);
  });
  it("heat index and wind chill", () => {
    expect(heatIndex(32, 70)).toBeGreaterThan(38);
    expect(windChill(-5, 30)).toBeCloseTo(-12.9, 0);
    expect(feelsLike(20, 50, 30)).toBe(20);
  });
});

describe("recommendations", () => {
  it("all good", () => {
    expect(indoorRecommendations({ temperature: 21.5, humidity: 50 }, de)).toEqual(["all_good"]);
  });
  it("dry winter air → humidifier", () => {
    expect(indoorRecommendations({ temperature: 21, humidity: 28 }, de, { temperature: -2, humidity: 85 })).toContain("humidify");
  });
  it("humid room, dry outside → ventilate", () => {
    expect(indoorRecommendations({ temperature: 22, humidity: 68 }, de, { temperature: 5, humidity: 80 })).toContain("ventilate");
  });
  it("humid room, muggy outside → dehumidifier", () => {
    const zones = { t: STANDARDS.de.temperature.summer, h: STANDARDS.de.humidity.summer };
    expect(indoorRecommendations({ temperature: 24, humidity: 68 }, zones, { temperature: 28, humidity: 75 })).toContain("dehumidify");
  });
  it("hot room, cool evening → air it", () => {
    expect(indoorRecommendations({ temperature: 27, humidity: 50 }, de, { temperature: 18, humidity: 60 })).toContain("cool_ventilate");
  });
  it("outdoor", () => {
    expect(outdoorRecommendations({ temperature: -5, feelsLike: -10 })).toContain("out_hat");
    expect(outdoorRecommendations({ temperature: 31, feelsLike: 33, uvIndex: 8 })).toEqual(
      expect.arrayContaining(["out_shade", "out_sunscreen", "out_drink"]),
    );
    expect(outdoorRecommendations({ temperature: 15, condition: "rainy" })).toContain("out_umbrella");
  });
  it("outdoor zones exist", () => {
    expect(OUTDOOR.temperature.optimal).toEqual([18, 24]);
  });
});

describe("target ring consistency", () => {
  it("dot is inside the acceptable ring when both axes are acceptable", () => {
    const p = targetPoint(23.4, 31, de.t, de.h);
    expect(Math.hypot(p.x, p.y)).toBeLessThanOrEqual(R_ACC + 1e-9);
    expect(Math.hypot(p.x, p.y)).toBeGreaterThan(R_OPT);
  });
  it("winter: warm & dry room → turn heating down, not ventilate", () => {
    const r = indoorRecommendations({ temperature: 23.4, humidity: 31 }, de, { temperature: 3, humidity: 88 });
    expect(r).toContain("heat_down");
    expect(r).not.toContain("cool_ventilate");
  });
});

import { describe as say } from "../src/i18n";
describe("status text", () => {
  it("combines temperature and humidity", () => {
    expect(say("ru", [0, 0])).toBe("Комфортно");
    expect(say("ru", [-2, 1])).toBe("Холодно и влажно");
    expect(say("ru", [0, -1])).toBe("Комфортно и сухо");
    expect(say("de", [1, -2])).toBe("Warm und sehr trocken");
  });
});
