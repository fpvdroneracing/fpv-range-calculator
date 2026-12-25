import { describe, expect, it } from "vitest";
import { allowedLossDb, dbmToMw, eirpMw, fresnelMidRadiusM, fsplDb, maxRangeKm, mwToDbm } from "./range";

describe("FPV range maths", () => {
  it("dBm ↔ mW", () => {
    expect(mwToDbm(1000)).toBeCloseTo(30, 10);
    expect(mwToDbm(25)).toBeCloseTo(13.98, 2);
    expect(dbmToMw(20)).toBeCloseTo(100, 8);
  });
  it("FSPL: 1 km at 2400 MHz ≈ 100.05 dB; Campbell Scientific example 32.2 km at 170 MHz ≈ 107.2 dB", () => {
    expect(Math.abs(fsplDb(1, 2400) - 100.05)).toBeLessThan(0.02);
    expect(Math.abs(fsplDb(10, 5800) - 127.72)).toBeLessThan(0.02);
    expect(Math.abs(fsplDb(32.2, 170) - 107.2)).toBeLessThan(0.05);
  });
  it("range is the inverse of the path loss", () => {
    const i = { freqMhz: 5800, txPowerMw: 25, txGainDbi: 2, rxGainDbi: 2, rxSensitivityDbm: -90, fadeMarginDb: 10 };
    const d = maxRangeKm(i);
    expect(fsplDb(d, 5800)).toBeCloseTo(allowedLossDb(i), 8);
  });
  it("6 dB more budget doubles the free-space range", () => {
    const base = { freqMhz: 5800, txPowerMw: 25, txGainDbi: 0, rxGainDbi: 0, rxSensitivityDbm: -90, fadeMarginDb: 10 };
    expect(maxRangeKm({ ...base, rxGainDbi: 6.0206 }) / maxRangeKm(base)).toBeCloseTo(2, 4);
  });
  it("Fresnel radius and EIRP", () => {
    expect(fresnelMidRadiusM(1, 5.8)).toBeCloseTo(3.592, 2);
    expect(fresnelMidRadiusM(10, 5.8)).toBeCloseTo(11.358, 1);
    expect(eirpMw(25, 3)).toBeCloseTo(49.9, 1);
  });
});
