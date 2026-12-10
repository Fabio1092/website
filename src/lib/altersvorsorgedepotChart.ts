import type { YearRow } from "./altersvorsorgedepot";
import { formatEuro } from "./altersvorsorgedepot";

/**
 * Stacked yearly bars for the Altersvorsorgedepot calculator, rendered as an SVG string so the same
 * markup works at build time (no-JS fallback) and in the browser. Palette validated with the dataviz
 * validator (light surface): own contributions brand-500, allowances gold-500, growth indigo.
 * Negative growth is drawn below the zero line and the actual depot value is shown as a line.
 */
export const CHART_COLORS = {
  own: "#01a6aa",
  allowances: "#c9a227",
  growth: "#4659c2",
  value: "#0a0a0a",
} as const;

const escape = (text: string) => text.replace(/&/g, "&amp;").replace(/</g, "&lt;");

/** Short axis labels: "250 Tsd. €", "1,2 Mio. €". */
export function formatAxisEuro(value: number): string {
  const abs = Math.abs(value);
  const nf = (v: number, digits: number) => new Intl.NumberFormat("de-DE", { maximumFractionDigits: digits }).format(v);
  if (abs >= 1_000_000) return `${nf(value / 1_000_000, 1)} Mio. €`;
  if (abs >= 1_000) return `${nf(value / 1_000, 0)} Tsd. €`;
  return `${nf(value, 0)} €`;
}

/** Tick step of 1, 2, 2.5 or 5 × 10^k so that the range splits into about `count` parts. */
export function niceStep(range: number, count = 4): number {
  if (!(range > 0)) return 1;
  const raw = range / count;
  const power = Math.pow(10, Math.floor(Math.log10(raw)));
  for (const factor of [1, 2, 2.5, 5, 10]) {
    if (raw <= factor * power) return factor * power;
  }
  return 10 * power;
}

export function renderDepotChart(rows: YearRow[], startAge: number, width = 640): string {
  const height = width < 480 ? 230 : 280;
  const n = Math.max(rows.length, 1);

  const top = Math.max(1, ...rows.map((r) => Math.max(r.value, r.own + r.allowances + Math.max(r.growth, 0))));
  const bottom = Math.min(0, ...rows.map((r) => Math.min(r.growth, r.value)));
  const step = niceStep(top - bottom);
  const yMax = Math.ceil(top / step) * step;
  const yMin = Math.floor(bottom / step) * step;

  // Left margin from the longest tick label (about 6.3 px per character at 11 px).
  const ticks: number[] = [];
  for (let tick = yMin; tick <= yMax + step / 2; tick += step) ticks.push(Math.abs(tick) < step / 1000 ? 0 : tick);
  const longest = Math.max(...ticks.map((tick) => formatAxisEuro(tick).length));
  const margin = { top: 12, right: 8, bottom: 30, left: Math.ceil(longest * 6.3) + 14 };
  const plotW = Math.max(40, width - margin.left - margin.right);
  const plotH = height - margin.top - margin.bottom;
  const y = (v: number) => margin.top + ((yMax - v) / (yMax - yMin)) * plotH;

  const band = plotW / n;
  const gap = band > 8 ? 2 : band > 3 ? 1 : 0;
  const barW = Math.max(1, band - gap);
  const parts: string[] = [];

  for (const tick of ticks) {
    const ty = y(tick).toFixed(1);
    const zero = tick === 0;
    parts.push(
      `<line x1="${margin.left}" x2="${width - margin.right}" y1="${ty}" y2="${ty}" stroke="${zero ? "rgba(10,10,10,0.35)" : "rgba(10,10,10,0.08)"}" stroke-width="1"/>`,
      `<text x="${margin.left - 8}" y="${ty}" text-anchor="end" dominant-baseline="middle" font-size="11" fill="rgba(43,43,43,0.7)">${escape(formatAxisEuro(zero ? 0 : tick))}</text>`,
    );
  }

  const hasNegative = rows.some((r) => r.growth < 0);
  rows.forEach((row, i) => {
    const x = (margin.left + i * band + gap / 2).toFixed(2);
    const w = barW.toFixed(2);
    const segment = (from: number, to: number, color: string) => {
      const y1 = y(Math.max(from, to));
      const h = Math.abs(y(from) - y(to));
      if (h < 0.05) return;
      parts.push(`<rect x="${x}" y="${y1.toFixed(2)}" width="${w}" height="${h.toFixed(2)}" fill="${color}"/>`);
    };
    segment(0, row.own, CHART_COLORS.own);
    segment(row.own, row.own + row.allowances, CHART_COLORS.allowances);
    if (row.growth >= 0) segment(row.own + row.allowances, row.own + row.allowances + row.growth, CHART_COLORS.growth);
    else segment(0, row.growth, CHART_COLORS.growth);
  });

  if (hasNegative) {
    const points = rows.map((row, i) => `${(margin.left + i * band + band / 2).toFixed(1)},${y(row.value).toFixed(1)}`).join(" ");
    parts.push(`<polyline points="${points}" fill="none" stroke="#ffffff" stroke-width="4" stroke-linejoin="round"/>`);
    parts.push(`<polyline points="${points}" fill="none" stroke="${CHART_COLORS.value}" stroke-width="2" stroke-linejoin="round"/>`);
  }

  // Age labels: start, regular steps and the retirement age, at most ~6 labels.
  const labelEvery = [1, 2, 5, 10, 15, 20].find((s) => n / s <= (width < 480 ? 4 : 7)) ?? 20;
  const lastX = margin.left + (n - 1) * band + band / 2;
  rows.forEach((row, i) => {
    const isLast = i === rows.length - 1;
    const cx = margin.left + i * band + band / 2;
    if (!isLast && (row.year % labelEvery !== 0 || lastX - cx < 48)) return;
    parts.push(
      `<text x="${cx.toFixed(1)}" y="${height - 10}" text-anchor="${isLast ? "end" : "middle"}" font-size="11" fill="rgba(43,43,43,0.7)">${isLast ? `${row.age} J.` : row.age}</text>`,
    );
  });

  // Invisible hit targets, one per year and full plot height, for the hover tooltip.
  rows.forEach((_, i) => {
    parts.push(
      `<rect data-i="${i}" x="${(margin.left + i * band).toFixed(2)}" y="${margin.top}" width="${band.toFixed(2)}" height="${plotH}" fill="transparent"/>`,
    );
  });

  const last = rows[rows.length - 1];
  const label = last
    ? `Säulendiagramm: Entwicklung deines Depots von ${startAge} bis ${last.age} Jahren. Zum Rentenbeginn ${formatEuro(last.value)}, davon ${formatEuro(last.own)} eigene Einzahlungen, ${formatEuro(last.allowances)} Zulagen und ${formatEuro(last.growth)} Wertentwicklung. Alle Werte stehen auch in der Tabelle unter dem Diagramm.`
    : "Diagramm ohne Werte";

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}" width="${width}" height="${height}" style="display:block;max-width:100%;height:auto" role="img" aria-label="${escape(label).replace(/"/g, "&quot;")}" font-family="Inter Variable, ui-sans-serif, system-ui, sans-serif">${parts.join("")}</svg>`;
}

/** Table rows (every few years plus the last year) for the accessible table view. */
export function tableRows(rows: YearRow[]): YearRow[] {
  const every = rows.length > 30 ? 5 : rows.length > 12 ? 2 : 1;
  return rows.filter((row, i) => row.year % every === 0 || i === rows.length - 1);
}
