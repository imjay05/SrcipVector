import { useEffect, useMemo, useState } from "react";
import api from "../api/client";

export default function useHoldings() {
  const [holdings, setHoldings] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let alive = true;
    const load = async () => {
      try {
        const { data } = await api.get("/holdings");
        if (alive) setHoldings(data);
      } catch {
        /* ignore, keep old data */
      } finally {
        if (alive) setLoading(false);
      }
    };
    load();
    const id = setInterval(load, 5000);
    window.addEventListener("sv:trade", load);
    return () => {
      alive = false;
      clearInterval(id);
      window.removeEventListener("sv:trade", load);
    };
  }, []);

  const totals = useMemo(() => {
    const invested = holdings.reduce((a, h) => a + h.invested, 0);
    const current = holdings.reduce((a, h) => a + h.currentValue, 0);
    const pnl = current - invested;
    const pct = invested === 0 ? 0 : (pnl / invested) * 100;
    return { invested, current, pnl, pct };
  }, [holdings]);

  return { holdings, totals, loading };
}