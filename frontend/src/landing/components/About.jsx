import { useEffect, useRef, useState } from "react";
import "../styles/about.css";

function useReveal(threshold = 0.15) {
  const ref = useRef(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (!("IntersectionObserver" in window)) {
      setShown(true);
      return;
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShown(true);
          io.disconnect();
        }
      },
      { threshold }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [threshold]);

  return [ref, shown];
}

function CountUp({ to, run, suffix = "" }) {
  const [n, setN] = useState(0);

  useEffect(() => {
    if (!run) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setN(to);
      return;
    }
    let raf;
    let start;
    const tick = (t) => {
      if (start === undefined) start = t;
      const p = Math.min((t - start) / 1200, 1);
      setN(Math.round(to * (1 - Math.pow(1 - p, 3))));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [run, to]);

  return <>{n}{suffix}</>;
}

const ICONS = {
  live: (<><path d="M3 17l6-6 4 4 8-8" /><path d="M15 7h6v6" /></>),
  trade: (<><path d="M4 7h14" /><path d="M14 3l4 4-4 4" /><path d="M20 17H6" /><path d="M10 13l-4 4 4 4" /></>),
  holdings: (<><rect x="3" y="7" width="18" height="13" rx="2" /><path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" /></>),
  charts: (<><path d="M21 12a9 9 0 1 1-9-9" /><path d="M12 3a9 9 0 0 1 9 9h-9z" /></>),
  compare: (<><path d="M3 17l5-5 4 3 6-8" /><path d="M3 11l5-4 4 4 6-5" /><path d="M3 21h18" /></>),
  wallet: (<><rect x="3" y="6" width="18" height="14" rx="2" /><path d="M3 10h18" /><path d="M16 15h2" /></>),
  clock: (<><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></>),
  history: (<><path d="M3 12a9 9 0 1 0 3-6.7L3 8" /><path d="M3 3v5h5" /><path d="M12 7v5l3 2" /></>),
  screen: (<><rect x="3" y="4" width="18" height="12" rx="2" /><path d="M8 20h8M12 16v4" /></>),
};

/* ---------- content ---------- */

const FEATURES = [
  {
    icon: "live",
    t: "Live market prices",
    d: "Prices for 80+ NSE stocks refresh in the background. Data comes from Yahoo Finance, so it can run slightly behind the exchange."
  },
  {
    icon: "trade",
    t: "Buy and sell",
    d: "Orders fill at the live price set by the server, after checks on your wallet balance and the shares you own."
  },
  {
    icon: "holdings",
    t: "Holdings and P&L",
    d: "See average cost, current value, profit or loss and day change for every stock you hold."
  },
  {
    icon: "charts",
    t: "Portfolio charts",
    d: "A doughnut and a bar chart show where your money sits. Green slices are profit, red are loss."
  },
  {
    icon: "compare",
    t: "Compare stocks",
    d: "Pick 2 to 5 stocks and see their last 10 trading days on one multi-line chart, with daily open and close values and the top and lowest performer."
  },
  {
    icon: "wallet",
    t: "Wallet with Razorpay",
    d: "Add funds through Razorpay checkout in test mode. Each payment is verified on the server before your wallet is credited."
  },
  {
    icon: "clock",
    t: "Market hours",
    d: "Trading follows the NSE window, Monday to Friday, 9:15 AM to 3:30 PM IST. The top bar shows whether the market is open."
  },
  {
    icon: "history",
    t: "Order history",
    d: "Every buy and sell is saved with its time, price and amount, so you can look back at what you did."
  },
  {
    icon: "screen",
    t: "Works on any screen",
    d: "The dashboard adapts to laptops, tablets and phones, watchlist and trading window included."
  },
];

export default function About() {
  const [headRef, headShown] = useReveal();
  const [statsRef, statsShown] = useReveal(0.3);
  const [gridRef, gridShown] = useReveal(0.1);

  return (
    <section id="about" className="ab">
      <div className="ab-bg" aria-hidden="true">
        <span className="ab-orb ab-orb-a" />
        <span className="ab-orb ab-orb-b" />
      </div>

      <div className="lp-container">
        {/* intro */}
        <div ref={headRef} className={`ab-head ${headShown ? "in" : ""}`}>
          <div className="ab-reveal" style={{ "--i": 0 }}>
            <span className="lp-eyebrow">About</span>
            <h2 className="lp-h2">Practice the Indian market without risking a rupee</h2>
            <p className="lp-lead">
              ScripVector is a trading dashboard built around live NSE data. Watch 80+ stocks, place buy and sell
              orders at live prices, compare stocks side by side, and follow your holdings, profit and loss in one
              clean place.
            </p>
          </div>
        </div>

        {/* stats */}
        <div ref={statsRef} className={`ab-stats ${statsShown ? "in" : ""}`}>
          <div className="ab-stat ab-reveal" style={{ "--i": 0 }}>
            <strong><CountUp to={80} run={statsShown} suffix="+" /></strong>
            <span>NSE stocks to watch and trade</span>
          </div>
          <div className="ab-stat ab-reveal" style={{ "--i": 1 }}>
            <strong>9:15 – 3:30</strong>
            <span><i className="ab-pulse" />IST, Monday to Friday</span>
          </div>
          <div className="ab-stat ab-reveal" style={{ "--i": 2 }}>
            <strong><CountUp to={100} run={statsShown} suffix="%" /></strong>
            <span>virtual, no real money involved</span>
          </div>
        </div>

        {/* features */}
        <h3 className="ab-sub">What is inside the project</h3>
        <div ref={gridRef} className={`ab-grid ${gridShown ? "in" : ""}`}>
          {FEATURES.map((f, i) => (
            <article
              key={f.t}
              className={`ab-feature ab-reveal ${i === 0 ? "is-hero" : ""}`}
              style={{ "--i": i }}>
              <span className="ab-icon">
                <svg viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round">
                  {ICONS[f.icon]}
                </svg>
              </span>
              <h4>{f.t}</h4>
              <p>{f.d}</p>

              {i === 0 && (
                <svg className="ab-spark"
                  viewBox="0 0 200 60"
                  preserveAspectRatio="none"
                  aria-hidden="true">
                  <path pathLength="1" d="M0 48 L25 40 L50 44 L75 26 L100 32 L125 14 L150 20 L175 8 L200 12" />
                </svg>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}