import { Link } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import HeroVisual from "./HeroVisual";
import useHeroQuotes from "./useHeroQuotes";

export default function Hero() {
  const { user } = useAuth();
  const startTo = user ? "/app" : "/signup";
  const { quotes, open } = useHeroQuotes();

  return (
    <section id="home" className="hero">
      {/* ---------- animated background ---------- */}
      <div className="hero-bg" aria-hidden="true">
        <span className="hero-panel" />
        <span className="hero-dots" />
        <span className="hero-orb hero-orb-a" />
        <span className="hero-orb hero-orb-b" />
        <svg className="hero-trend" viewBox="0 0 400 140" fill="none">
          <path pathLength="1" d="M10 120 L70 78 L130 96 L200 44 L260 62 L330 20 L390 34" />
          <circle cx="70" cy="78" r="5" />
          <circle cx="200" cy="44" r="5" />
          <circle cx="330" cy="20" r="5" />
        </svg>
      </div>

      <div className="lp-container hero-inner">
        {/* ---------- copy ---------- */}
        <div className="hero-copy">
          <h1 className="hero-title hero-up" style={{ "--i": 0 }}>
            Master Your
            <br />
            <span className="hero-grad">Portfolio</span>
          </h1>

          <p className="hero-tag hero-up" style={{ "--i": 1 }}>
            <span>The ultimate NSE</span>
            Virtual Trading Simulator
          </p>

          <p className="hero-sub hero-up" style={{ "--i": 2 }}>
            The smartest way to trade, track holdings and grow your equity with ease.
          </p>

          <div className="hero-cta hero-up" style={{ "--i": 3 }}>
            <Link to={startTo} className="lp-btn lp-btn-green lp-btn-lg hero-start">
              Get Started
            </Link>
            <a href="#about" className="lp-btn lp-btn-outline lp-btn-lg">
              Learn More
            </a>
          </div>

          <div className="hero-pills hero-up" style={{ "--i": 4 }}>
            <span className="hero-pill hero-pill-blue">
              80+ NSE Stocks
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4"
                strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M3 17l6-6 4 4 8-8" />
                <path d="M15 7h6v6" />
              </svg>
            </span>
            <span className="hero-pill hero-pill-green">
              Live Market Status
              <i className="hero-live" aria-hidden="true" />
            </span>
          </div>
        </div>

        <HeroVisual quotes={quotes} open={open} user={user} />
      </div>
    </section>
  );
}