// Generated from the fpv-calculators core (https://github.com/fpvdroneracing/fpv-calculators). Do not edit by hand.
// Input checks, result lines with the rounding and wording of fpvdrone.racing/tools/fpv-range-calculator, and `report`.
import { BAND_NOTES, allowedLossDb, eirpMw, fresnelMidRadiusM, maxRangeKm } from "./range.js";
import { LABELS } from "./labels.js";
import { TEXTS, type Locale } from "./texts.js";

export type ComputeError = "invalid" | "overlapInvalid" | "usableInvalid" | "rateInvalid" | "packsInvalid";
export type Computed<T> = { ok: true; value: T } | { ok: false; error: ComputeError };

const bad = (error: ComputeError = "invalid"): { ok: false; error: ComputeError } => ({ ok: false, error });
const num = (v: unknown): v is number => typeof v === "number" && Number.isFinite(v);
const pos = (v: unknown): v is number => num(v) && v > 0;

export interface RangeInput {
  freqMhz: number;
  txPowerMw: number;
  txGainDbi?: number; // default 2
  rxGainDbi?: number; // default 2
  rxSensitivityDbm?: number; // default -90
  fadeMarginDb?: number; // default 10
}

export type Band = keyof typeof BAND_NOTES;

export interface RangeResult {
  allowedLossDb: number;
  rangeKm: number;
  fresnelM: number;
  fresnel60M: number;
  eirpMw: number;
  band: Band;
}

export function computeRange(i: RangeInput): Computed<RangeResult> {
  const input = {
    freqMhz: i.freqMhz,
    txPowerMw: i.txPowerMw,
    txGainDbi: i.txGainDbi ?? 2,
    rxGainDbi: i.rxGainDbi ?? 2,
    rxSensitivityDbm: i.rxSensitivityDbm ?? -90,
    fadeMarginDb: i.fadeMarginDb ?? 10,
  };
  if (!pos(input.freqMhz) || !pos(input.txPowerMw) || !num(input.txGainDbi) || !num(input.rxGainDbi)) return bad();
  if (!num(input.rxSensitivityDbm) || !num(input.fadeMarginDb) || input.fadeMarginDb < 0) return bad();
  const rangeKm = maxRangeKm(input);
  if (!pos(rangeKm)) return bad();
  const fresnelM = fresnelMidRadiusM(rangeKm, input.freqMhz / 1000);
  const key = String(input.freqMhz);
  return {
    ok: true,
    value: {
      allowedLossDb: allowedLossDb(input),
      rangeKm,
      fresnelM,
      fresnel60M: fresnelM * 0.6,
      eirpMw: eirpMw(input.txPowerMw, input.txGainDbi),
      band: key in BAND_NOTES && key !== "custom" ? (key as Band) : "custom",
    },
  };
}

export interface Row { label: string; value: string }
export interface Lines { rows: Row[]; notes: string[] }

const tag = (l: Locale) => (l === "ro" ? "ro-RO" : "en-GB");
const fmt = (l: Locale, n: number, digits: number) =>
  new Intl.NumberFormat(tag(l), { maximumFractionDigits: digits, minimumFractionDigits: digits }).format(n);

/** Fills "{name}" and "{name, plural, one {# x} other {# y}}" placeholders. */
export function fill(template: string, values: Record<string, number>, locale: Locale): string {
  const plural = template.replace(/\{(\w+), plural, ((?:\w+ \{[^{}]*\}\s*)+)\}/g, (_, name: string, forms: string) => {
    const n = values[name];
    const map: Record<string, string> = {};
    for (const m of forms.matchAll(/(\w+) \{([^{}]*)\}/g)) map[m[1]] = m[2];
    const form = map[new Intl.PluralRules(tag(locale)).select(n)] ?? map.other ?? "";
    return form.replace(/#/g, String(n));
  });
  return plural.replace(/\{(\w+)\}/g, (_, name: string) => String(values[name]));
}

export function rangeLines(r: RangeResult, l: Locale): Lines {
  const t = LABELS[l].range;
  const km = `${fmt(l, r.rangeKm, 2)} km`;
  return {
    rows: [
      { label: t.allowedLoss, value: `${fmt(l, r.allowedLossDb, 1)} dB` },
      { label: t.range, value: r.rangeKm < 1 ? `${km} (≈ ${fmt(l, r.rangeKm * 1000, 0)} m)` : km },
      { label: t.fresnel, value: `${fmt(l, r.fresnelM, 1)} m` },
      { label: t.fresnel60, value: `${fmt(l, r.fresnel60M, 1)} m` },
      { label: t.eirp, value: `${fmt(l, r.eirpMw, r.eirpMw < 100 ? 1 : 0)} mW` },
    ],
    notes: [BAND_NOTES[r.band][l]],
  };
}

export interface Report {
  title: string;
  ok: boolean;
  /** Present when ok is false: what to fix. */
  message?: string;
  values?: RangeResult;
  rows: Row[];
  notes: string[];
  factorsTitle: string;
  factors: readonly string[];
  disclaimer: string;
  url: string;
}

/** Checks the input, runs the maths and returns the values, the formatted lines, the factors that change real results and the no-liability note. */
export function report(input: RangeInput, locale: Locale = "en"): Report {
  const text = TEXTS[locale];
  const base = { title: text.title, factorsTitle: text.factorsTitle, factors: text.factors, disclaimer: text.disclaimer, url: TEXTS.url[locale] };
  const c: Computed<RangeResult> = typeof input === "object" && input !== null ? computeRange(input) : { ok: false, error: "invalid" };
  if (!c.ok) {
    const L = LABELS[locale];
    return { ...base, ok: false, message: L.invalid, rows: [], notes: [] };
  }
  return { ...base, ok: true, values: c.value, ...rangeLines(c.value, locale) };
}
