export const MAX_MONTHLY_PREMIUM = 10000;

export type ParsedAmount =
  | { ok: true; value: number }
  | { ok: false; error: "empty" | "negative" | "invalid" | "zero" | "tooLarge" };

/** Parses a euro amount typed in German ("1.234,56") or plain ("1234.56") notation. */
export function parseEuro(raw: string, { allowZero = false } = {}): ParsedAmount {
  let s = raw.replace(/[\s€ ]/g, "");
  if (s === "") return { ok: false, error: "empty" };
  if (/^[-−]/.test(s)) return { ok: false, error: "negative" };
  if (!/^[0-9.,]+$/.test(s)) return { ok: false, error: "invalid" };

  if (s.includes(",")) {
    s = s.replace(/\./g, "");
    if ((s.match(/,/g) ?? []).length > 1) return { ok: false, error: "invalid" };
    s = s.replace(",", ".");
  } else if (/^\d{1,3}(\.\d{3})+$/.test(s)) {
    s = s.replace(/\./g, "");
  } else if ((s.match(/\./g) ?? []).length > 1) {
    return { ok: false, error: "invalid" };
  }

  const value = Number(s);
  if (!Number.isFinite(value)) return { ok: false, error: "invalid" };
  if (value === 0 && !allowZero) return { ok: false, error: "zero" };
  if (value > MAX_MONTHLY_PREMIUM) return { ok: false, error: "tooLarge" };
  return { ok: true, value };
}

export interface IncreaseResult {
  monthlyDiff: number;
  percent: number;
  yearlyExtra: number;
  totalExtra: number;
  direction: "up" | "same" | "down";
}

export function calculateIncrease(oldPremium: number, newPremium: number, years: number): IncreaseResult {
  const monthlyDiff = round2(newPremium - oldPremium);
  const percent = oldPremium > 0 ? (monthlyDiff / oldPremium) * 100 : 0;
  const extraPerMonth = Math.max(monthlyDiff, 0);
  return {
    monthlyDiff,
    percent,
    yearlyExtra: round2(extraPerMonth * 12),
    totalExtra: round2(extraPerMonth * 12 * years),
    direction: monthlyDiff > 0 ? "up" : monthlyDiff < 0 ? "down" : "same",
  };
}

const euroFormat = new Intl.NumberFormat("de-DE", { style: "currency", currency: "EUR" });
const percentFormat = new Intl.NumberFormat("de-DE", { minimumFractionDigits: 1, maximumFractionDigits: 1 });

export const formatEuro = (value: number) => euroFormat.format(value);

export function formatSignedEuro(value: number) {
  if (value === 0) return euroFormat.format(0);
  return (value > 0 ? "+" : "−") + euroFormat.format(Math.abs(value));
}

export function formatSignedPercent(value: number) {
  if (Math.abs(value) < 0.05) return "0,0 %";
  return (value > 0 ? "+" : "−") + percentFormat.format(Math.abs(value)) + " %";
}

export const formatYears = (years: number) => (years === 1 ? "1 Jahr" : `${years} Jahren`);

function round2(value: number) {
  return Math.round(value * 100) / 100;
}
