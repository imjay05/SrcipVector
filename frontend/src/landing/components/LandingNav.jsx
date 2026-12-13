import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import "../styles/nav.css";

const NAV = [
  { 
    id: "home", 
    label: "Home" 
  },
  { 
    id: "about", 
    label: "About" 
  },
  { 
    id: "contact", 
    label: "Contact" 
  },
];

export default function LandingNav() {
  const { user } = useAuth();
  const [open, setOpen] = useState(false);
  const headerRef = useRef(null);

  const close = () => setOpen(false);
  const toTop = () => {
    close();
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    const onPointer = (e) => {
      if (headerRef.current && !headerRef.current.contains(e.target)) setOpen(false);
    };
    const onResize = () => window.innerWidth > 820 && setOpen(false);

    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointer);
    window.addEventListener("resize", onResize);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointer);
      window.removeEventListener("resize", onResize);
    };
  }, [open]);

  const buttons = user ? (
    <Link to="/app" className="lp-btn lp-btn-green" onClick={close}>Open Dashboard</Link>
  ) : (
    <>
      <Link to="/login" className="lp-btn lp-btn-outline nv-login" onClick={close}>Login</Link>
      <Link to="/signup" className="lp-btn lp-btn-green" onClick={close}>Sign up</Link>
    </>
  );

  return (
    <header className="nv" ref={headerRef}>
      <div className="nv-inner">
        <Link to="/" className="nv-brand" onClick={toTop}>
          <img src="/logo.png" alt="" />
          <span className="brand-name">ScripVector</span>
        </Link>

        <nav id="nv-menu" className={`nv-links ${open ? "open" : ""}`} aria-label="Main">
          {NAV.map((n) => (
            <a key={n.id} href={`#${n.id}`} onClick={close}>{n.label}</a>
          ))}
          <div className="nv-cta">{buttons}</div>
        </nav>

        <div className="nv-actions">
          <div className="nv-btns">{buttons}</div>
          <button
            type="button"
            className={`nv-burger ${open ? "open" : ""}`}
            aria-label="Toggle menu"
            aria-expanded={open}
            aria-controls="nv-menu"
            onClick={() => setOpen(!open)}>
            <span /><span /><span />
          </button>
        </div>
      </div>
    </header>
  );
}