import { useEffect, useRef, useState } from "react";
import "../styles/contact.css";

const FORMSPREE_URL = import.meta.env.VITE_FORMSPREE_URL;
const CONTACT_EMAIL = import.meta.env.VITE_CONTACT_EMAIL;

const TEAM = "ScripVector Team";

const TOPICS = [
  "Feedback on the dashboard or the trading flow",
  "Questions about how a feature works",
  "Bugs or anything that looks wrong",
  "project conversations"
];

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

const EMPTY = { name: "", email: "", subject: "", message: "" };

export default function Contact() {
  const [ref, shown] = useReveal();
  const [form, setForm] = useState(EMPTY);
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const onSubmit = async (e) => {
    e.preventDefault();
    if (loading) return;

    // hidden spam trap: real visitors never fill it, bots do
    const trap = new FormData(e.currentTarget).get("_gotcha");
    if (trap) {
      setSent(true);
      return;
    }

    if (!FORMSPREE_URL) {
      setError("The contact form is not connected yet.");
      return;
    }

    setError("");
    setLoading(true);

    try {
      const res = await fetch(FORMSPREE_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          name: form.name,
          email: form.email,
          subject: form.subject,
          message: form.message,
          _subject: form.subject.trim() || `ScripVector enquiry from ${form.name}`,
        }),
      });

      if (res.ok) {
        setSent(true);
      } else {
        setError("Something went wrong. Please try again.");
      }
    } catch {
      setError("Network error. Please check your connection and try again.");
    } finally {
      setLoading(false);
    }
  };

  const reset = () => {
    setSent(false);
    setForm(EMPTY);
    setError("");
  };

  const mailHref = `mailto:${CONTACT_EMAIL || ""}?subject=${encodeURIComponent("Message for the ScripVector team")}`;

  return (
    <section id="contact" ref={ref} className={`ct ${shown ? "in" : ""}`}>
      <div className="ct-bg" aria-hidden="true">
        <span className="ct-orb ct-orb-a" />
        <span className="ct-orb ct-orb-b" />
      </div>

      <div className="lp-container ct-inner">
        {/* ---------- left ---------- */}
        <div className="ct-left">
          <div className="ct-badge ct-reveal" style={{ "--i": 0 }}>Get in touch</div>

          <h2 className="ct-title ct-reveal" style={{ "--i": 1 }}>
            Have questions?<br />
            <span>We're here to help.</span>
          </h2>

          <p className="ct-desc ct-reveal" style={{ "--i": 2 }}>
            Questions about the project, feedback, or other conversation? Send a message and it goes straight
            to the {TEAM}.
          </p>

          <a className="ct-mail ct-reveal" style={{ "--i": 3 }} href={mailHref}>
            <span className="ct-mail-icon">
              <svg viewBox="0 0 24 24" 
              fill="none" 
              stroke="currentColor" 
              strokeWidth="1.8" 
              strokeLinecap="round" 
              strokeLinejoin="round">
                <rect x="3" y="5" width="18" height="14" rx="2" />
                <path d="M3 7l9 6 9-6" />
              </svg>
            </span>
            <div className="ct-mail-text">
              <p className="ct-mail-label">Email the {TEAM}</p>
            </div>
            <span className="lp-btn lp-btn-green">Write email</span>
          </a>

          <div className="ct-topics ct-reveal" style={{ "--i": 4 }}>
            <p className="ct-topics-title">You can write to us about</p>
            <ul>
              {TOPICS.map((t) => (
                <li key={t}>
                  <svg viewBox="0 0 24 24" 
                  fill="none" 
                  stroke="currentColor" 
                  strokeWidth="3" 
                  strokeLinecap="round" 
                  strokeLinejoin="round" 
                  aria-hidden="true">
                    <path d="M5 12.5l4.5 4.5L19 7.5" />
                  </svg>
                  {t}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* ---------- right ---------- */}
        <div className="ct-right ct-reveal" style={{ "--i": 2 }}>
          {sent ? (
            <div className="ct-success" role="status">
              <div className="ct-success-icon">
                <svg viewBox="0 0 24 24" 
                fill="none" 
                stroke="currentColor" 
                strokeWidth="3" 
                strokeLinecap="round" 
                strokeLinejoin="round">
                  <path pathLength="1" d="M5 12.5l4.5 4.5L19 7.5" />
                </svg>
              </div>
              <h3>Message sent</h3>
              <p>Thanks for reaching out. Your message has gone to the {TEAM}.</p>
              <div className="ct-success-actions">
                <button type="button" className="lp-btn lp-btn-outline" onClick={reset}>
                  Send another
                </button>
              </div>
            </div>
          ) : (
            <form className="ct-form" onSubmit={onSubmit}>
              <div className="ct-to">
                <span>To</span>
                <b>{TEAM}</b>
              </div>

              <div className="ct-row">
                <div className="ct-field">
                  <label htmlFor="ct-name">Full name</label>
                  <input id="ct-name" 
                  name="name" 
                  autoComplete="name" 
                  placeholder="Your name" 
                  required value={form.name} 
                  onChange={onChange} />
                </div>
                <div className="ct-field">
                  <label htmlFor="ct-email">Email</label>
                  <input id="ct-email" 
                  name="email" 
                  type="email" 
                  autoComplete="email" 
                  placeholder="you@example.com" 
                  required value={form.email} 
                  onChange={onChange} />
                </div>
              </div>

              <div className="ct-field">
                <label htmlFor="ct-subject">Subject</label>
                <input id="ct-subject" 
                name="subject" 
                placeholder="What is this about?" 
                value={form.subject} 
                onChange={onChange} />
              </div>

              <div className="ct-field">
                <label htmlFor="ct-message">Message</label>
                <textarea id="ct-message" 
                name="message" 
                rows="5" 
                placeholder="Tell us how we can help..." 
                required value={form.message} 
                onChange={onChange} />
              </div>

              <input
                type="text"
                name="_gotcha"
                className="ct-trap"
                tabIndex={-1}
                autoComplete="off"
                aria-hidden="true"
                style={{ 
                  position: "absolute", 
                  left: "-9999px", 
                  width: 1, 
                  height: 1, 
                  opacity: 0, 
                  pointerEvents: "none" 
                }}
              />

              {error && <p className="ct-error" role="alert">{error}</p>}

              <button type="submit" className="ct-submit" disabled={loading}>
                <svg width="16" 
                height="16" 
                viewBox="0 0 24 24" 
                fill="none" 
                stroke="currentColor" 
                strokeWidth="2" 
                strokeLinecap="round" 
                strokeLinejoin="round" 
                aria-hidden="true">
                  <line x1="22" y1="2" x2="11" y2="13" />
                  <polygon points="22 2 15 22 11 13 2 9 22 2" />
                </svg>
                {loading ? "Sending..." : "Send message"}
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}