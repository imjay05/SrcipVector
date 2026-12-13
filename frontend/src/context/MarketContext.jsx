import { createContext, useContext, useEffect, useMemo, useState } from "react";
import api from "../api/client";
import { useAuth } from "./AuthContext";

const MarketContext = createContext(null);
const POLL_MS = 5000;

export function MarketProvider({ children }) {
  const { user } = useAuth();
  const [stocks, setStocks] = useState([]);
  const [marketOpen, setMarketOpen] = useState(false);
  const [loading, setLoading] = useState(true);
  const userId = user?.id;

  useEffect(() => {
    if (!userId) return;
    let alive = true;

    const load = async () => {
      try {
        const [s, m] = await Promise.all([
          api.get("/market/stocks"),
          api.get("/market/status"),
        ]);
        if (!alive) return;
        setStocks(s.data);
        setMarketOpen(m.data.open);
      } catch {
        /* keep last known prices */
      } finally {
        if (alive) setLoading(false);
      }
    };

    load();
    const id = setInterval(load, POLL_MS);
    return () => {
      alive = false;
      clearInterval(id);
    };
  }, [userId]);

  const bySymbol = useMemo(
    () => Object.fromEntries(stocks.map((s) => [s.symbol, s])),
    [stocks]
  );

  return (
    <MarketContext.Provider value={{ stocks, bySymbol, marketOpen, loading }}>
      {children}
    </MarketContext.Provider>
  );
}

export const useMarket = () => useContext(MarketContext);