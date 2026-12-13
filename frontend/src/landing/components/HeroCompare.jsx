const SERIES = [
  { s: "RELIANCE", c: "#1f5fd6", d: [0, 0.6, 0.3, 1.1, 1.8, 1.4, 2.3, 2.9, 2.6, 3.4] },
  { s: "TCS", c: "#2ea043", d: [0, 0.9, 1.7, 1.2, 2.4, 3.1, 3.8, 3.3, 4.4, 5.2] },
  { s: "INFY", c: "#d32f3c", d: [0, -0.5, -1.2, -0.7, -1.6, -1.1, -2.0, -1.4, -2.3, -1.8] },
];

const ALL = SERIES.flatMap((x) => x.d);
const MIN = Math.min(...ALL);
const MAX = Math.max(...ALL);
const STEP = 200 / 9;

const y = (v) => 64 - ((v - MIN) / (MAX - MIN)) * 58;
const line = (d) =>
  d.map((v, i) => `${i ? "L" : "M"}${(i * STEP).toFixed(1)} ${y(v).toFixed(1)}`).join(" ");
const signed = (v) => `${v >= 0 ? "+" : "−"}${Math.abs(v).toFixed(2)}%`;

export default function HeroCompare() {
  return (
    <div className="hd-card hc">
      <div className="hc-head">
        <p className="hd-label">Compare stocks</p>
        <span className="hc-tag">10 days · performance %</span>
      </div>

      <svg className="hc-svg" viewBox="0 0 200 70" preserveAspectRatio="none">
        <line className="hc-zero" x1="0" x2="200" y1={y(0)} y2={y(0)} />
        {SERIES.map((x, i) => (
          <path
            key={x.s}
            className="hc-line"
            pathLength="1"
            d={line(x.d)}
            stroke={x.c}
            style={{ animationDelay: `${i * 0.25}s` }}
          />
        ))}
      </svg>

      <div className="hc-legend">
        {SERIES.map((x) => {
          const end = x.d[x.d.length - 1];
          return (
            <span key={x.s}>
              <i style={{ background: x.c }} />
              {x.s} <b className={end >= 0 ? "profit" : "loss"}>{signed(end)}</b>
            </span>
          );
        })}
      </div>
    </div>
  );
}