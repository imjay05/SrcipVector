import { useState } from "react";
import { Link, Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { errorMessage } from "../api/client";
import AuthLayout from "../components/AuthLayout";

export default function Login() {
  const { user, login } = useAuth();
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  // already logged in, ya login abhi successful hua: seedha dashboard
  if (user) return <Navigate to="/app" replace />;

  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const onSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setBusy(true);
    try {
      await login(form.email, form.password);
      // navigate nahi: user set hote hi upar wala <Navigate> dashboard par bhej dega
    } catch (err) {
      setError(errorMessage(err));
      setBusy(false);
    }
  };

  return (
    <AuthLayout variant="login">
      <form className="auth-card" onSubmit={onSubmit}>
        <div className="auth-brand">
          <img src="/logo.png" alt="" />
          <span>ScripVector</span>
        </div>
        <h1 className="auth-title">Welcome back</h1>
        <p className="auth-sub">Login to your trading account</p>

        {error && <div className="auth-error" role="alert">{error}</div>}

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
          autoComplete="current-password"
          required
          value={form.password}
          onChange={onChange}
        />

        <button className="submit" disabled={busy}>
          {busy ? "Logging in..." : "Login"}
        </button>

        <p className="auth-switch">
          New to ScripVector? <Link to="/signup">Create account</Link>
        </p>
      </form>
    </AuthLayout>
  );
}