import { useMemo } from "react";
import {
  Chart as ChartJS, CategoryScale, LinearScale, PointElement, LineElement, Tooltip, Legend,
} from "chart.js";
import { Line } from "react-chartjs-2";
import { MODES, signed } from "../utils/compare";
import { inr } from "../utils/format";

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Tooltip, Legend);

export default function CompareChart({ chart, mode, setMode }) {
  const options = useMemo(
    () => ({
      responsive: true,
      interaction: { mode: "index", intersect: false },
      plugins: {
        legend: { position: "top" },
        tooltip: {
          callbacks: {
            label: (c) =>
              mode === "pct"
                ? `${c.dataset.label}: ${signed(c.parsed.y)}`
                : `${c.dataset.label}: ₹${inr(c.parsed.y)}`,
          },
        },
      },
      scales: {
        y: { ticks: { callback: (v) => (mode === "pct" ? `${v}%` : `₹${v}`) } },
      },
    }),
    [mode]
  );

  return (
    <div className="section">
      <div className="cmp-modes">
        {MODES.map((m) => (
          <button
            key={m.key}
            className={mode === m.key ? "active" : ""}
            onClick={() => setMode(m.key)}
          >
            {m.label}
          </button>
        ))}
      </div>
      <Line data={chart} options={options} />
    </div>
  );
}