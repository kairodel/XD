import { useState, type FormEvent, type ReactNode } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Button, Field, Notice } from "../../components/ui";
import { friendlyError } from "../../lib/errors";
import { useAuth } from "./AuthContext";

function AuthLayout({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="relative flex min-h-full items-center justify-center overflow-y-auto p-4" style={{ paddingTop: "calc(1rem + var(--safe-top))", paddingBottom: "calc(1rem + var(--safe-bottom))" }}>
      <motion.div
        aria-hidden
        className="pointer-events-none absolute -left-24 -top-24 h-72 w-72 rounded-full bg-accent/30 blur-3xl"
        animate={{ x: [0, 40, 0], y: [0, 30, 0] }}
        transition={{ duration: 14, repeat: Infinity }}
      />
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass relative z-10 w-full max-w-md rounded-3xl p-6"
      >
        <div className="text-4xl font-extrabold neon-text">XD</div>
        <div className="mb-5 text-xs text-white/60">Your Next Obsession</div>
        <h1 className="mb-4 text-xl font-bold">{title}</h1>
        {children}
      </motion.div>
    </div>
  );
}

export function LoginPage() {
  const { login } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function submit(e: FormEvent) {
    e.preventDefault();
    setError("");
    setBusy(true);
    try {
      await login(email, password);
    } catch (err) {
      setError(friendlyError(err));
    }
    setBusy(false);
  }

  return (
    <AuthLayout title="Log in">
      <form onSubmit={submit} className="flex flex-col gap-4">
        {error && <Notice>{error}</Notice>}
        <Field label="Email" type="email" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
        <Field label="Password" type="password" autoComplete="current-password" value={password} onChange={(e) => setPassword(e.target.value)} required />
        <Button type="submit" loading={busy}>Log in</Button>
        <div className="flex justify-between text-sm text-white/70">
          <Link to="/reset" className="underline">Forgot password?</Link>
          <Link to="/register" className="underline">Create account</Link>
        </div>
      </form>
    </AuthLayout>
  );
}

export function RegisterPage() {
  const { register } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [username, setUsername] = useState("");
  const [displayName, setDisplayName] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function submit(e: FormEvent) {
    e.preventDefault();
    setError("");
    if (!/^[a-zA-Z0-9_]{3,20}$/.test(username)) {
      setError("Username must be 3 to 20 characters: letters, numbers or underscore.");
      return;
    }
    if (password.length < 8) {
      setError("Password must be at least 8 characters.");
      return;
    }
    if (!displayName.trim() || displayName.trim().length > 40) {
      setError("Display name must be 1 to 40 characters.");
      return;
    }
    setBusy(true);
    try {
      await register(email, password, username, displayName);
    } catch (err) {
      setError(friendlyError(err));
    }
    setBusy(false);
  }

  return (
    <AuthLayout title="Create your account">
      <form onSubmit={submit} className="flex flex-col gap-4">
        {error && <Notice>{error}</Notice>}
        <Field label="Display name" value={displayName} onChange={(e) => setDisplayName(e.target.value)} maxLength={40} required />
        <Field label="Username" autoCapitalize="none" autoCorrect="off" value={username} onChange={(e) => setUsername(e.target.value)} maxLength={20} required />
        <Field label="Email" type="email" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
        <Field label="Password (8+ characters)" type="password" autoComplete="new-password" value={password} onChange={(e) => setPassword(e.target.value)} required />
        <Button type="submit" loading={busy}>Sign up</Button>
        <div className="text-center text-sm text-white/70">
          Already have an account? <Link to="/login" className="underline">Log in</Link>
        </div>
      </form>
    </AuthLayout>
  );
}

export function ResetPage() {
  const { resetPassword } = useAuth();
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [sent, setSent] = useState(false);
  const [busy, setBusy] = useState(false);

  async function submit(e: FormEvent) {
    e.preventDefault();
    setError("");
    setBusy(true);
    try {
      await resetPassword(email);
      setSent(true);
    } catch (err) {
      setError(friendlyError(err));
    }
    setBusy(false);
  }

  return (
    <AuthLayout title="Reset password">
      <form onSubmit={submit} className="flex flex-col gap-4">
        {error && <Notice>{error}</Notice>}
        {sent && <Notice kind="ok">If that email has an account, a reset link is on its way. Check spam too.</Notice>}
        <Field label="Email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
        <Button type="submit" loading={busy}>Send reset link</Button>
        <div className="text-center text-sm text-white/70">
          <Link to="/login" className="underline">Back to log in</Link>
        </div>
      </form>
    </AuthLayout>
  );
}
