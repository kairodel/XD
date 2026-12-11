import { useState } from "react";
import { Button, Notice } from "../../components/ui";
import { friendlyError } from "../../lib/errors";
import { useAuth } from "./AuthContext";

export default function VerifyEmailPage() {
  const { user, resendVerification, refreshUser, logout } = useAuth();
  const [msg, setMsg] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function run(fn: () => Promise<void>, ok: string) {
    setMsg("");
    setError("");
    setBusy(true);
    try {
      await fn();
      setMsg(ok);
    } catch (e) {
      setError(friendlyError(e));
    }
    setBusy(false);
  }

  return (
    <div className="flex min-h-full items-center justify-center p-4">
      <div className="glass w-full max-w-md rounded-3xl p-6">
        <div className="text-4xl font-extrabold neon-text">XD</div>
        <h1 className="mb-2 mt-4 text-xl font-bold">Verify your email</h1>
        <p className="mb-4 text-sm text-white/70">
          We sent a verification link to <b>{user?.email}</b>. Open it, then come back and tap the button below. Check your spam folder too.
        </p>
        <div className="flex flex-col gap-3">
          {error && <Notice>{error}</Notice>}
          {msg && <Notice kind="ok">{msg}</Notice>}
          <Button loading={busy} onClick={() => run(async () => {
            await refreshUser();
          }, "Checked. If you have verified, the app opens now.")}>
            I have verified
          </Button>
          <Button variant="ghost" loading={busy} onClick={() => run(resendVerification, "Verification email sent again.")}>
            Resend email
          </Button>
          <Button variant="ghost" onClick={() => logout()}>Log out</Button>
        </div>
      </div>
    </div>
  );
}
