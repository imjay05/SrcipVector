import HeroCompare from "./HeroCompare";
import HeroCards from "./HeroCards";
import HeroDonut from "./HeroDonut";
import { HOLD, fmt } from "./heroData";

export default function HeroVisual({ quotes, open, user }) {
  return (
    <div className="hero-visual" role="img"
      aria-label="ScripVector dashboard preview with live NSE prices, a 3-stock comparison chart, orders and holdings">
      <span className="hero-glow" aria-hidden="true" />

      {/* equity line */}
      <svg className="hero-line" viewBox="0 0 400 200" preserveAspectRatio="none" aria-hidden="true">
        <defs>
          <linearGradient id="hl-fill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#3ecf5e" stopOpacity="0.45" />
            <stop offset="1" stopColor="#3ecf5e" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path className="hl-area" d="M0 170 L50 140 L100 152 L150 100 L200 118 L260 62 L320 80 L400 24 L400 200 L0 200 Z" />
        <path className="hl-stroke" pathLength="1" d="M0 170 L50 140 L100 152 L150 100 L200 118 L260 62 L320 80 L400 24" />
      </svg>

      <div className="stage" aria-hidden="true">
        <div className="scale">
          {/* Razorpay pill */}
          <div className="hd-pay">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <rect x="3" y="5" width="18" height="14" rx="3" />
              <path d="M3 10h18" />
            </svg>
            <div>
              <b>Razorpay</b>
              <small>Secure payments · test mode</small>
            </div>
          </div>

          {/* dashboard window */}
          <div className="hd">
            <div className="hd-top">
              <span className="hd-brand">
                <img src="/logo.png" alt="" />
                ScripVector
              </span>
              <span className={`hd-open ${open ? "" : "closed"}`}>
                <i />
                {open ? "Market open" : "Market closed"}
              </span>
              <span className="hd-wallet">₹5,698.45</span>
            </div>

            <div className="hd-body">
              <div className="hd-watch">
                <div className="hd-search">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
                    <circle cx="11" cy="11" r="7" />
                    <path d="M20 20l-4-4" />
                  </svg>
                  Search stock
                </div>
                {quotes.map((q) => {
                  const pct = (q.p / q.prev - 1) * 100;
                  return (
                    <div key={q.s} className={`hd-row ${pct >= 0 ? "up" : "down"}`}>
                      <span className="hd-sym">{q.s}</span>
                      <span className="hd-px">
                        <b key={q.n} className={q.n ? (q.dir > 0 ? "flash-up" : "flash-down") : ""}>
                          {fmt(q.p)}
                        </b>
                        <small>{pct >= 0 ? "+" : "−"}{Math.abs(pct).toFixed(2)}%</small>
                      </span>
                    </div>
                  );
                })}
              </div>

              <div className="hd-main">
                <h4>Hi, {user?.name || "User"}!</h4>
                <HeroCompare />

                <div className="hd-card hd-hold">
                  <div>
                    <p className="hd-label">Holdings ({HOLD.length})</p>
                    <p className="hd-big profit">+3.78 <small>+0.19%</small></p>
                    <p className="hd-muted">
                      Current value <b>2,044.38</b> · Investment <b>2,040.60</b>
                    </p>
                  </div>
                  <HeroDonut />
                </div>
              </div>
            </div>

            <div className="hd-toast"><i /> Order filled · BUY ITC × 1</div>
          </div>

          <HeroCards />
        </div>
      </div>
    </div>
  );
}