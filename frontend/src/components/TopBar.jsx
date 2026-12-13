import Menu from "./Menu";
import { useAuth } from "../context/AuthContext";
import { useMarket } from "../context/MarketContext";
import { inr } from "../utils/format";

export default function TopBar() {
  const { user } = useAuth();
  const { marketOpen, loading } = useMarket();

  return (
    <div className="topbar-container">
      <div className="indices-container">
        <div className="exchange-box">
          <p className="index exchange">NSE</p>
          {!loading && (
            <span className={`market-status ${marketOpen ? "open" : "closed"}`}>
              <span className="dot" />
              {marketOpen ? "Market Open" : "Market Closed"}
            </span>
          )}
        </div>

        <div className="wallet-box">
          <span className="index">Wallet</span>
          <span className="index-points wallet">₹{inr(user?.walletBalance)}</span>
        </div>
      </div>

      <Menu />
    </div>
  );
}