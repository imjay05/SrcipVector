export const COLORS = ["#1f5fd6", "#2ea043", "#d32f3c", "#f59e0b", "#8b5cf6"];
export const MIN = 2;
export const MAX = 5;

export const MODES = [
  { key: "pct", label: "Performance %" },
  { key: "close", label: "Closing price" },
  { key: "open", label: "Opening price" },
];

export const shortDate = (d) =>
  new Date(d + "T00:00:00").toLocaleDateString("en-IN", { day: "2-digit", month: "short" });

export const signed = (v) => `${v >= 0 ? "+" : ""}${v.toFixed(2)}%`;

// turns API data into chart.js data + lookup tables for the table
export function buildView(data, mode) {
  const dates = [...new Set(data.series.flatMap((s) => s.points.map((p) => p.date)))].sort();
  const lookup = data.series.map((s) => Object.fromEntries(s.points.map((p) => [p.date, p])));

  const datasets = data.series.map((s, i) => {
    const base = s.points[0].close;
    return {
      label: s.symbol,
      borderColor: COLORS[i],
      backgroundColor: COLORS[i],
      tension: 0.25,
      pointRadius: 3,
      spanGaps: true,
      data: dates.map((d) => {
        const p = lookup[i][d];
        if (!p) return null;
        return mode === "pct" ? +(((p.close - base) / base) * 100).toFixed(2) : p[mode];
      }),
    };
  });

  return { dates, lookup, chart: { labels: dates.map(shortDate), datasets } };
}