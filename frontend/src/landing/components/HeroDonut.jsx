import { HOLD, RING } from "./heroData";

export default function HeroDonut() {
  let start = 0;
  const slices = RING.map(([len, color]) => {
    const s = { len, color, from: start };
    start += len;
    return s;
  });

  return (
    <div className="hd-donut">
      <svg viewBox="0 0 120 120">
        <g transform="rotate(-90 60 60)">
          {slices.map((s, i) => (
            <circle
              key={i}
              pathLength="100"
              cx="60"
              cy="60"
              r="44"
              stroke={s.color}
              strokeDasharray={`${s.len - 1.5} ${101.5 - s.len}`}
              strokeDashoffset={-s.from}
            />
          ))}
        </g>
      </svg>
      <span><b>{HOLD.length}</b>stocks</span>
    </div>
  );
}