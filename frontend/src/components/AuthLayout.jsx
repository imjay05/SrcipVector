import { Link } from "react-router-dom";

const ticks = [
  { 
    s: "RELIANCE", p: "1,336.70", 
    c: "+0.07%", 
    up: true 
  },
  { 
    s: "TCS", 
    p: "2,542.00", 
    c: "+1.68%", 
    up: true 
  },
  { 
    s: "INFY", 
    p: "1,159.90", 
    c: "+0.70%", 
    up: true 
  },
  { 
    s: "LT", 
    p: "4,120.40", 
    c: "-0.23%", 
    up: false 
  },
];

const steps = [
  "Create your account",
  "Add test funds with Razorpay",
  "Place your first buy order",
  "Compare 2 to 5 stocks on one chart",
];

const copy = {
  login: {
    heading: "Pick up where you left off",
    text: "Your watchlist, orders, holdings and stock comparisons are right where you left them.",
  },
  signup: {
    heading: "Start trading in minutes",
    text: "Create a free account, practice with a virtual wallet and compare stocks side by side. No real money moves.",
  },
};

export default function AuthLayout({ variant = "login", children }) {
  const { heading, text } = copy[variant];

  return (
    <div className="auth-page">
      <aside className="auth-hero" aria-hidden="true">
        <Link to="/" className="auth-hero-brand">
          <img src="/logo.png" alt="" />
          <span>ScripVector</span>
        </Link>

        <div className="auth-hero-copy">
          <h2>{heading}</h2>
          <p>{text}</p>
        </div>

        <svg className="auth-chart" viewBox="0 0 400 140" preserveAspectRatio="none">
          <path className="auth-chart-area" d="M0 110 L50 95 L100 102 L150 70 L200 80 L250 45 L300 55 L350 22 L400 30 L400 140 L0 140 Z" />
          <path className="auth-chart-line" pathLength="1" d="M0 110 L50 95 L100 102 L150 70 L200 80 L250 45 L300 55 L350 22 L400 30" />
        </svg>

        {variant === "login" ? (
          <ul className="auth-ticks">
            {ticks.map((t, i) => (
              <li key={t.s} style={{ animationDelay: `${1.1 + i * 0.12}s` }}>
                <b>{t.s}</b>
                <span>{t.p}</span>
                <em className={t.up ? "up" : "down"}>{t.c}</em>
              </li>
            ))}
            <li style={{ animationDelay: `${1.1 + ticks.length * 0.12}s` }}>
              <b>Compare</b>
              <span>2–5 stocks</span>
            </li>
          </ul>
        ) : (
          <ol className="auth-ticks auth-steps">
            {steps.map((label, i) => (
              <li key={label} style={{ animationDelay: `${1.1 + i * 0.12}s` }}>
                <i>{i + 1}</i>
                <span>{label}</span>
              </li>
            ))}
          </ol>
        )}
      </aside>

      <main className="auth-side">{children}</main>
    </div>
  );
}