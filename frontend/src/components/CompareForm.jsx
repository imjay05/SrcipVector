import { COLORS, MIN, MAX } from "../utils/compare";

export default function CompareForm({ inputs, bad, setAt, add, remove, compare, busy, error }) {
  const filled = inputs.filter((s) => s.trim()).length;

  return (
    <div className="section">
      <span><p>Choose stocks ({filled}/{MAX})</p></span>
      <p className="cmp-hint">
        Type 2 to 5 stock names from your watchlist (e.g. RELIANCE, TCS), then press Compare.
      </p>

      <div className="cmp-inputs">
        {inputs.map((v, i) => (
          <div className={`cmp-input ${bad.includes(i) ? "invalid" : ""}`} key={i}>
            <i style={{ background: COLORS[i] }} />
            <input
              placeholder={`Stock ${i + 1}`}
              value={v}
              autoComplete="off"
              spellCheck={false}
              onChange={(e) => setAt(i, e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && compare()}
            />
            {i >= MIN && (
              <button type="button" onClick={() => remove(i)} aria-label="Remove">×</button>
            )}
          </div>
        ))}
        {inputs.length < MAX && (
          <button type="button" className="cmp-add" onClick={add}>+ Add stock</button>
        )}
      </div>

      {error && <p className="ow-error">{error}</p>}

      <button className="btn btn-blue" onClick={compare} disabled={busy}>
        {busy ? "Comparing..." : "Compare"}
      </button>
    </div>
  );
}