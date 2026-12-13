import useHoldings from "../hooks/useHoldings";
import { useOrderWindow } from "../context/OrderWindowContext";
import { inr } from "../utils/format";
import VerticalGraph from "./VerticalGraph";

export default function Holdings() {
  const { holdings, totals, loading } = useHoldings();
  const { openOrderWindow } = useOrderWindow();

  const data = {
    labels: holdings.map((h) => h.name),
    datasets: [
      {
        label: "Current value (₹)",
        data: holdings.map((h) => h.currentValue),
        backgroundColor: "rgba(31, 95, 214, 0.85)",
      },
    ],
  };

  if (loading){
    return <div className="list-empty">Loading holdings...</div>;
  }

  return (
    <>
      <h3 className="title">Holdings ({holdings.length})</h3>

      <div className="order-table">
        <table>
          <thead>
            <tr>
              <th>Instrument</th>
              <th>Qty.</th>
              <th>Avg. cost</th>
              <th>LTP</th>
              <th>Cur. val</th>
              <th>P&amp;L</th>
              <th>Net chg.</th>
              <th>Day chg.</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {holdings.map((h) => (
              <tr key={h.name}>
                <td>{h.name}</td>
                <td>{h.qty}</td>
                <td>{inr(h.avg)}</td>
                <td>{inr(h.price)}</td>
                <td>{inr(h.currentValue)}</td>
                <td className={h.pnl >= 0 ? "profit" : "loss"}>{inr(h.pnl)}</td>
                <td className={h.pnl >= 0 ? "profit" : "loss"}>{h.net}</td>
                <td className={h.day.startsWith("-") ? "loss" : "profit"}>{h.day}</td>
                <td>
                  <button className="holding-sell" onClick={() => openOrderWindow(h.name, "SELL")}>
                    Sell
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {holdings.length === 0 && (
          <div className="list-empty">No holdings yet. Buy a stock from your watchlist.</div>
        )}
      </div>

      <div className="row">
        <div className="col">
          <h5>{inr(totals.invested)}</h5>
          <p>Total investment</p>
        </div>
        <div className="col">
          <h5>{inr(totals.current)}</h5>
          <p>Current value</p>
        </div>
        <div className="col">
          <h5 className={totals.pnl >= 0 ? "profit" : "loss"}>
            {inr(totals.pnl)} ({totals.pct >= 0 ? "+" : ""}
            {totals.pct.toFixed(2)}%)
          </h5>
          <p>P&amp;L</p>
        </div>
      </div>

      {holdings.length > 0 && <VerticalGraph data={data} />}
    </>
  );
}