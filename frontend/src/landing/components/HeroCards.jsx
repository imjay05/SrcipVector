import { HOLD, ORDERS } from "./heroData";

// floating glass cards
export default function HeroCards() {
  return (
    <>
      <div className="hf hf-orders">
        <h5>Orders ({ORDERS.length})</h5>
        <div className="hf-head"><span>STOCK</span><span>TYPE</span><span>QTY</span><span>PRICE</span></div>
        {ORDERS.map((o, i) => (
          <div key={`${o.s}-${i}`} className="hf-row" style={{ "--r": i }}>
            <b>{o.s}</b>
            <em className={o.t === "BUY" ? "buy" : "sell"}>{o.t}</em>
            <span>{o.q}</span>
            <span>{o.p}</span>
          </div>
        ))}
        <span className="hf-tab">Buy &amp; Sell</span>
      </div>

      <div className="hf hf-hold">
        <h5>Holdings ({HOLD.length})</h5>
        <div className="hf-head"><span>STOCK</span><span>QTY</span><span>LTP</span><span>P&amp;L</span></div>
        {HOLD.map((h, i) => (
          <div key={h.s} className="hf-row" style={{ "--r": i + 5 }}>
            <b>{h.s}</b>
            <span>{h.q}</span>
            <span>{h.l}</span>
            <span className={h.pl.startsWith("−") ? "loss" : "profit"}>{h.pl}</span>
          </div>
        ))}
        <span className="hf-tab">Track Holdings</span>
      </div>
    </>
  );
}