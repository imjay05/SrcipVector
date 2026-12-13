import { useEffect, useRef, useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const links = [
  { 
    to: "/app", 
    label: "Dashboard", 
    end: true 
  },
  { 
    to: "/app/watchlist", 
    label: "Watchlist", 
    compactOnly: true 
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

export default function Menu() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [open, setOpen] = useState(null); // null | "menu" | "profile"
  const actionsRef = useRef(null);

  const initials = (user?.name || "U")
    .split(" ")
    .map((w) => w[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();

  // bahar click / tap karne par dropdown band
  useEffect(() => {
    if (!open) return;
    const onDown = (e) => {
      if (actionsRef.current && !actionsRef.current.contains(e.target)) setOpen(null);
    };
    document.addEventListener("mousedown", onDown);
    document.addEventListener("touchstart", onDown);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("touchstart", onDown);
    };
  }, [open]);

  const toggle = (name) => setOpen((o) => (o === name ? null : name));

  const handleLogout = async () => {
    setOpen(null);
    try {
      await logout();
    } finally {
      navigate("/", { replace: true });
    }
  };

  return (
    <div className="menu-container">
      <div
        className="menu-brand"
        onClick={() => navigate("/")}
        role="link"
        style={{ cursor: "pointer" }}>
        <img src="/logo.png" alt="ScripVector" className="brand-logo" />
        <span className="brand-name">ScripVector</span>
      </div>

      <div className="menus">
        {/* desktop nav */}
        <ul>
          {links
            .filter((l) => !l.compactOnly)
            .map((l) => (
              <li key={l.to}>
                <NavLink to={l.to} end={l.end} style={{ textDecoration: "none" }}>
                  {({ isActive }) => (
                    <p className={isActive ? "menu selected" : "menu"}>{l.label}</p>
                  )}
                </NavLink>
              </li>
            ))}
        </ul>
        <hr />

        <div className="menu-actions" ref={actionsRef}>
          {/* user avatar: name, email, logout */}
          <div className="profile" onClick={() => toggle("profile")}>
            <div className="avatar">{initials}</div>

            {open === "profile" && (
              <div className="profile-dropdown" onClick={(e) => e.stopPropagation()}>
                <p className="username">{user?.name}</p>
                <p>{user?.email}</p>
                <button onClick={handleLogout}>Logout</button>
              </div>
            )}
          </div>

          {/* hamburger: sirf tablet / mobile par */}
          <div className="menu-toggle-wrap">
            <button
              type="button"
              className="menu-toggle"
              aria-label="Open menu"
              aria-expanded={open === "menu"}
              onClick={() => toggle("menu")}>
              <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
                <path
                  d="M4 6h16M4 12h16M4 18h16"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  fill="none"
                />
              </svg>
            </button>

            {open === "menu" && (
              <nav className="menu-dropdown">
                {links.map((l) => (
                  <NavLink key={l.to} to={l.to} end={l.end} onClick={() => setOpen(null)}>
                    {l.label}
                  </NavLink>
                ))}
              </nav>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}