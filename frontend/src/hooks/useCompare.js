import { useMemo, useState } from "react";
import api, { errorMessage } from "../api/client";
import { useMarket } from "../context/MarketContext";
import { MIN, MAX, buildView } from "../utils/compare";

export default function useCompare() {
  const { bySymbol } = useMarket();
  const [inputs, setInputs] = useState(["", ""]);
  const [bad, setBad] = useState([]); // indexes of wrong boxes
  const [data, setData] = useState(null);
  const [mode, setMode] = useState("pct");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  const setAt = (i, v) => {
    setInputs((prev) => prev.map((x, j) => (j === i ? v.toUpperCase() : x)));
    setBad((prev) => prev.filter((x) => x !== i));
  };
  const add = () => inputs.length < MAX && setInputs([...inputs, ""]);
  const remove = (i) => {
    setInputs((prev) => prev.filter((_, j) => j !== i));
    setBad([]);
  };

  const compare = async () => {
    setError("");
    setBad([]);

    const filled = inputs
      .map((s, i) => ({ s: s.trim(), i }))
      .filter((x) => x.s);

    if (filled.length < MIN) return setError("Enter at least 2 stock names from your watchlist");

    const unknown = filled.filter((x) => !bySymbol[x.s]);
    if (unknown.length) {
      setBad(unknown.map((x) => x.i));
      return setError(`Not in your watchlist: ${unknown.map((x) => x.s).join(", ")}`);
    }

    const seen = new Set();
    const dups = filled.filter((x) => (seen.has(x.s) ? true : (seen.add(x.s), false)));
    if (dups.length) {
      setBad(dups.map((x) => x.i));
      return setError("Each stock can be used only once");
    }

    setBusy(true);
    try {
      const symbols = filled.map((x) => x.s);
      const { data } = await api.get("/market/compare", {
        params: { symbols: symbols.join(",") },
      });
      setData(data);
    } catch (e) {
      setError(errorMessage(e));
    } finally {
      setBusy(false);
    }
  };

  const view = useMemo(() => (data ? buildView(data, mode) : null), [data, mode]);

  return { inputs, bad, setAt, add, remove, compare, data, view, mode, setMode, busy, error };
}