import { useState } from "react";
import { Link, Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { errorMessage } from "../api/client";
import AuthLayout from "../components/AuthLayout";

export default function Signup() {
  const { user, signup } = useAuth();
  const [form, setForm] = useState({ name: "", email: "", password: "", confirm: "" });
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  if (user) return <Navigate to="/app" replace />;

  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const onSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (form.password.length < 6) {
      return setError("Password must be at least 6 characters");
    }
    if (form.password !== form.confirm) {
      return setError("Passwords do not match");
    }

    setBusy(true);
    try {
      await signup(form.name, form.email, form.password);
      // navigate nahi: user set hote hi upar wala <Navigate> dashboard par bhej dega
    } catch (err) {
      setError(errorMessage(err));
      setBusy(false);
    }
  };

  return (
    <AuthLayout variant="signup">
      <form className="auth-card" onSubmit={onSubmit}>
        <div className="auth-brand">
          <img src="/logo.png" alt="" />
          <span>ScripVector</span>
        </div>
        <h1 className="auth-title">Create your account</h1>
        <p className="auth-sub">Start practice trading with a virtual wallet</p>

        {error && <div className="auth-error" role="alert">{error}</div>}

        <label htmlFor="name">Full name</label>
        <input
          id="name"
          name="name"
          autoComplete="name"
          required
          value={form.name}
          onChange={onChange}
        />

        <label htmlFor="email">Email</label>
        <input
          id="email"
          name="email"
          type="email"
          autoComplete="email"
          required
          value={form.email}
          onChange={onChange}
        />

        <label htmlFor="password">Password</label>
        <input
          id="password"
          name="password"
          type="password"
          autoComplete="new-password"
          required
          value={form.password}
          onChange={onChange}
        />

        <label htmlFor="confirm">Confirm password</label>
        <input
          id="confirm"
          name="confirm"
          type="password"
          autoComplete="new-password"
          required
          value={form.confirm}
          onChange={onChange}
        />

        <button className="submit" disabled={busy}>
          {busy ? "Creating account..." : "Sign up"}
        </button>

        <p className="auth-switch">
          Already have an account? <Link to="/login">Login</Link>
        </p>
      </form>
    </AuthLayout>
  );
}