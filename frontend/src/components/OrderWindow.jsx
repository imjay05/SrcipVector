import { useState } from "react";
import api, { errorMessage } from "../api/client";
import { useAuth } from "../context/AuthContext";
import { useMarket } from "../context/MarketContext";
import useHoldings from "../hooks/useHoldings";
import { inr } from "../utils/format";

export default function OrderWindow({ symbol, initialMode, onClose }) {
  const { user, refreshUser } = useAuth();
  const { bySymbol, marketOpen } = useMarket();
  const { holdings } = useHoldings();

  const [mode, setMode] = useState(initialMode);
  const [qty, setQty] = useState("1");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const quote = bySymbol[symbol];
  const price = quote?.price ?? 0;
  const owned = holdings.find((h) => h.name === symbol)?.qty ?? 0;

  const q = Number(qty);
  const validQty = Number.isInteger(q) && q >= 1;
  const amount = validQty ? price * q : 0;
  const isBuy = mode === "BUY";

  const sellBlocked = !isBuy && (owned === 0 || q > owned);
  const buyBlocked = isBuy && amount > (user?.walletBalance ?? 0);

  const setMax = () => {
    if (isBuy) {
      const affordable = price > 0 ? Math.floor((user?.walletBalance ?? 0) / price) : 0;
      setQty(String(Math.max(affordable, 1)));
    } else {
      setQty(String(Math.max(owned, 1)));
    }
  };

  const submit = async () => {
    setBusy(true);
    setError("");
    setSuccess("");
    try {
      const { data } = await api.post("/orders", { symbol, qty: q, mode });
      setSuccess(`${data.mode} ${data.qty} ${data.symbol} @ ₹${inr(data.price)} executed`);
      await refreshUser();
      window.dispatchEvent(new Event("sv:trade"));
      setTimeout(onClose, 1300);
    } catch (e) {
      setError(errorMessage(e));
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="order-window">
      <div className={`ow-header ${isBuy ? "buy" : "sell"}`}>
        <h3>
          {symbol} <span>NSE</span>
        </h3>
        <div className="ow-tabs">
          <button className={isBuy ? "active" : ""} onClick={() => setMode("BUY")}>BUY</button>
          <button className={!isBuy ? "active" : ""} onClick={() => setMode("SELL")}>SELL</button>
        </div>
        <p>LTP ₹{inr(price)}</p>
      </div>

      <div className="ow-body">
        <div className="ow-inputs">
          <fieldset>
            <legend>Qty.</legend>
            <div className="ow-qty">
              <input type="number" 
              min="1" 
              step="1" 
              value={qty} 
              onChange={(e) => setQty(e.target.value)} 
              />
              <button type="button" className="ow-max" onClick={setMax}>Max</button>
            </div>
          </fieldset>
          <fieldset>
            <legend>Market price</legend>
            <input type="text" value={inr(price)} disabled readOnly />
          </fieldset>
        </div>

        <p className="ow-note">
          Orders execute at the live market price. You own <b>{owned}</b> share{owned === 1 ? "" : "s"} of {symbol}.
        </p>

        {!marketOpen && (
          <p className="ow-warn">Market is closed. Trading hours: Mon-Fri, 9:15 AM - 3:30 PM IST.</p>
        )}
        {!isBuy && owned === 0 && <p className="ow-warn">You don't own any {symbol} shares to sell.</p>}
        {!isBuy && owned > 0 && q > owned && (
          <p className="ow-warn">You can sell at most {owned} share{owned === 1 ? "" : "s"}.</p>
        )}
        {buyBlocked && <p className="ow-warn">Not enough wallet balance. Add funds first.</p>}
        {error && <p className="ow-error">{error}</p>}
        {success && <p className="ow-success">{success}</p>}
      </div>

      <div className="ow-footer">
        <span>
          {isBuy ? "Required" : "You receive"} ₹{inr(amount)}
          <br />
          Wallet ₹{inr(user?.walletBalance)}
        </span>
        <div>
          <button
            className={`btn ${isBuy ? "btn-blue" : "btn-orange"}`}
            disabled={busy || !marketOpen || !validQty || !quote || sellBlocked || buyBlocked}
            onClick={submit}>
            {busy ? "Placing..." : isBuy ? "Buy" : "Sell"}
          </button>
          <button className="btn btn-grey" onClick={onClose}>Cancel</button>
        </div>
      </div>
    </div>
  );
}