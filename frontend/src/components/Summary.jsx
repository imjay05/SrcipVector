import { useAuth } from "../context/AuthContext";
import useHoldings from "../hooks/useHoldings";
import { inr } from "../utils/format";
import DoughnutChart from "./DoughnutChart";

const GREENS = ["#2EA043", "#1E7B34", "#56C271", "#0F5A24", "#84D69A"];
const REDS = ["#D32F3C", "#A61F2B", "#E5606B", "#7E1620", "#F08F97"];

export default function Summary() {
  const { user } = useAuth();
  const { holdings, totals } = useHoldings();
  const profit = totals.pnl >= 0;

  let g = 0;
  let r = 0;
  const sliceColors = holdings.map((h) =>
    h.pnl >= 0 ? GREENS[g++ % GREENS.length] : REDS[r++ % REDS.length]
  );

  const chartData = {
    labels: holdings.map((h) => h.name),
    datasets: [
      {
        label: "Current value (₹)",
        data: holdings.map((h) => h.currentValue),
        backgroundColor: sliceColors,
        borderColor: "#fff",
        borderWidth: 2,
      },
    ],
  };

  return (
    <>
      <div className="username">
        <h6>Hi, {user?.name}!</h6>
      </div>

      <div className="section">
        <span><p>Equity</p></span>
        <div className="data">
          <div className="first">
            <h3>₹{inr(user?.walletBalance)}</h3>
            <p>Wallet balance (available to trade)</p>
          </div>
        </div>
      </div>

      <div className="section">
        <span><p>Holdings ({holdings.length})</p></span>
        <div className="data">
          <div className="first">
            <h3 className={profit ? "profit" : "loss"}>
              {inr(totals.pnl)} <small>{totals.pct >= 0 ? "+" : ""}{totals.pct.toFixed(2)}%</small>
            </h3>
            <p>P&amp;L</p>
          </div>
          <hr />
          <div className="second">
            <p>Current Value <span>{inr(totals.current)}</span></p>
            <p>Investment <span>{inr(totals.invested)}</span></p>
          </div>
        </div>
      </div>

      <div className="section">
        <span><p>Portfolio allocation</p></span>
        {holdings.length === 0 ? (
          <p className="list-empty">No holdings yet. Hover a stock in your watchlist and click Buy.</p>
        ) : (
          <div className="chart-box">
            <DoughnutChart data={chartData} />
          </div>
        )}
      </div>
    </>
  );
}