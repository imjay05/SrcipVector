import { useEffect, useState } from "react";
import { START, isMarketOpen } from "./heroData";

export default function useHeroQuotes() {
  const [quotes, setQuotes] = useState(START);
  const [open, setOpen] = useState(isMarketOpen);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setInterval(() => {
      setQuotes((prev) => {
        const i = Math.floor(Math.random() * prev.length);
        const move = (Math.random() * 0.1 + 0.02) / 100;
        const dir = Math.random() > 0.5 ? 1 : -1;
        return prev.map((q, k) =>
          k === i ? { ...q, p: q.p * (1 + dir * move), dir, n: q.n + 1 } : q
        );
      });
    }, 1600);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    const id = setInterval(() => setOpen(isMarketOpen()), 60000);
    return () => clearInterval(id);
  }, []);

  return { quotes, open };
}