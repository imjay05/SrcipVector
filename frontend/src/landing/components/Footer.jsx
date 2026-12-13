import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import "../styles/footer.css";

const EXPLORE = [
  { 
    href: "#home", 
    label: "Home" 
  },
  { 
    href: "#about", 
    label: "About" 
  },
  { 
    href: "#contact", 
    label: "Contact" 
  },
];

const PLATFORM = [
  { 
    to: "/app", 
    label: "Dashboard" 
  },
  { 
    to: "/app/orders", 
    label: "Orders" 
  },
  { 
    to: "/app/holdings", 
    label: "Holdings" 
  },
  { 
    to: "/app/compare", 
    label: "Compare" 
  },
  { 
    to: "/app/funds", 
    label: "Funds" 
  },
];

function useReveal(threshold = 0.1) {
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

export default function Footer() {
  const [ref, shown] = useReveal();
  const toTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

  return (
    <footer ref={ref} className={`ft ${shown ? "in" : ""}`}>
      <div className="lp-container">
        {/* call to action */}
        <div className="ft-cta ft-reveal" style={{ "--i": 0 }}>
          <div>
            <h3>Ready to practise trading?</h3>
            <p>Create a free account and start with a virtual wallet. No real money moves.</p>
          </div>
          <div className="ft-cta-actions">
            <Link to="/signup" className="lp-btn lp-btn-green">Create free account</Link>
            <Link to="/login" className="ft-cta-login">Login</Link>
          </div>
        </div>

        {/* columns */}
        <div className="ft-grid">
          <div className="ft-brandcol ft-reveal" style={{ "--i": 1 }}>
            <div className="ft-brand">
              <span className="ft-logo"><img src="/logo.png" alt="" /></span>
              <span className="brand-name">ScripVector</span>
            </div>
            <p className="ft-text">
              Trade, track holdings and grow your equity with live NSE prices. Watch 80+ stocks, place buy and sell
              orders, and follow your profit and loss in one dashboard.
            </p>

            <div className="ft-hours">
              <span className="ft-dot" aria-hidden="true" />
              <div>
                <small>NSE trading hours</small>
                <b>Mon to Fri, 9:15 AM to 3:30 PM IST</b>
              </div>
            </div>
          </div>

          <div className="ft-col ft-reveal" style={{ "--i": 2 }}>
            <h5>Explore</h5>
            {EXPLORE.map((l) => <a key={l.href} href={l.href}>{l.label}</a>)}
          </div>

          <div className="ft-col ft-reveal" style={{ "--i": 3 }}>
            <h5>Platform</h5>
            {PLATFORM.map((l) => <Link key={l.to} to={l.to}>{l.label}</Link>)}
          </div>

          <div className="ft-col ft-reveal" style={{ "--i": 4 }}>
            <h5>Account</h5>
            <Link to="/login">Login</Link>
            <Link to="/signup">Sign up</Link>
            <a href="#contact">Get in touch</a>
          </div>
        </div>

        {/* bottom bar */}
        <div className="ft-bottom ft-reveal" style={{ "--i": 5 }}>
          <div className="ft-legal">
            <p>© {new Date().getFullYear()} ScripVector. All rights reserved.</p>
            <p>
              A Virtual Stock Trading Platform. No real money is involved. This is not investment advice.
            </p>
            <p>ScripVector is not affiliated with NSE, Yahoo Finance or Razorpay.</p>
          </div>
        </div>
      </div>
    </footer>
  );
}