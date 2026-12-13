import { useMarket } from "../context/MarketContext";
import { COLORS, signed } from "../utils/compare";
import { inr } from "../utils/format";

export default function CompareCards({ data }) {
  const { bySymbol } = useMarket();

  return (
    <div className="cmp-cards">
      {data.series.map((s, i) => {
        const q = bySymbol[s.symbol];
        return (
          <div className="cmp-card" key={s.symbol} style={{ borderTopColor: COLORS[i] }}>
            <b>{s.symbol}</b>
            <h4>₹{inr(q?.price ?? s.points.at(-1).close)}</h4>
            <p>Prev close ₹{inr(q?.prevClose)}</p>
            <p>
              Today{" "}
              <span className={q?.change >= 0 ? "up" : "down"}>
                {q ? signed(q.changePercent) : "-"}
              </span>
            </p>
            <p>
              {data.days}d{" "}
              <span className={s.changePercent >= 0 ? "up" : "down"}>
                {signed(s.changePercent)}
              </span>
            </p>
            {s.symbol === data.best && <em className="cmp-tag best">Top performer</em>}
            {s.symbol === data.worst && <em className="cmp-tag worst">Lowest performer</em>}
          </div>
        );
      })}
    </div>
  );
}