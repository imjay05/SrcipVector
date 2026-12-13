import { useMemo, useState } from "react";
import { Tooltip } from "@mui/material";
import { KeyboardArrowDown, KeyboardArrowUp } from "@mui/icons-material";
import { useMarket } from "../context/MarketContext";
import { useOrderWindow } from "../context/OrderWindowContext";
import { inr } from "../utils/format";

function SearchSvg() {
  return (
    <svg className="search-icon" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M15.5 14h-.79l-.28-.27A6.47 6.47 0 0 0 16 9.5 6.5 6.5 0 1 0 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z" />
    </svg>
  );
}

export default function WatchList() {
  const { stocks, loading } = useMarket();
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return stocks.filter((s) => s.symbol.toLowerCase().includes(q));
  }, [stocks, query]);

  return (
    <div className="watchlist-container">
      <div className="search-container">
        <div className="search-box">
          <SearchSvg />
          <input
            type="text"
            name="search"
            id="search"
            aria-label="Search stocks"
            className="search"
            placeholder="search stock"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>
      </div>

      <ul className="list">
        {loading && <div className="list-empty">Loading live prices...</div>}
        {!loading && stocks.length === 0 && (
          <div className="list-empty">Prices unavailable. Is the backend running?</div>
        )}
        {filtered.map((stock) => (
          <WatchListItem stock={stock} key={stock.symbol} />
        ))}
      </ul>
    </div>
  );
}

function WatchListItem({ stock }) {
  const { openOrderWindow } = useOrderWindow();
  const up = stock.change >= 0;
  const color = up ? "up" : "down";

  return (
    <li>
      <div className="item">
        <p className={color}>{stock.symbol}</p>
        <div className="item-info">
          <span className="percent">
            {up ? "+" : ""}
            {stock.changePercent.toFixed(2)}%
          </span>
          {up ? <KeyboardArrowUp className="up" /> : <KeyboardArrowDown className="down" />}
          <span className={`price ${color}`}>{inr(stock.price)}</span>
        </div>
      </div>

      <span className="actions">
        <span>
          <Tooltip title="Buy" placement="top" arrow>
            <button className="buy" onClick={() => openOrderWindow(stock.symbol, "BUY")}>
              Buy
            </button>
          </Tooltip>
        </span>
      </span>
    </li>
  );
}