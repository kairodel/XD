import { useEffect, useState } from "react";
import GlassCard from "../../components/GlassCard";
import { Button, Field, Notice } from "../../components/ui";
import { friendlyError } from "../../lib/errors";
import { useAuth } from "../auth/AuthContext";

const later = ["Privacy", "Notifications", "Theme", "Premium"];

export default function SettingsPage() {
  const { user, profile, saveProfile, logout, deleteAccount } = useAuth();
  const [displayName, setDisplayName] = useState("");
  const [bio, setBio] = useState("");
  const [msg, setMsg] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [delPw, setDelPw] = useState("");
  const [delOpen, setDelOpen] = useState(false);
  const [delError, setDelError] = useState("");

  useEffect(() => {
    if (profile) {
      setDisplayName(profile.displayName);
      setBio(profile.bio);
    }
  }, [profile?.displayName, profile?.bio]);

  async function save() {
    setMsg("");
    setError("");
    if (!displayName.trim() || displayName.trim().length > 40 || bio.length > 160) {
      setError("Display name must be 1 to 40 characters and bio up to 160.");
      return;
    }
    setBusy(true);
    try {
      await saveProfile(displayName, bio);
      setMsg("Profile saved.");
    } catch (e) {
      setError(friendlyError(e));
    }
    setBusy(false);
  }

  async function remove() {
    setDelError("");
    try {
      await deleteAccount(delPw);
    } catch (e) {
      setDelError(friendlyError(e));
    }
  }

  const since = profile?.createdAt?.toDate?.().toLocaleDateString();

  return (
    <div className="flex flex-col gap-4">
      <h1 className="text-xl font-bold">Settings</h1>

      <GlassCard>
        <div className="mb-3">
          <div className="text-lg font-semibold">{profile?.displayName ?? "Your profile"}</div>
          <div className="text-sm text-white/60">@{profile?.username ?? "unknown"}</div>
          <div className="text-xs text-white/40">{user?.email}{since ? ` · Joined ${since}` : ""}</div>
        </div>
        <div className="flex flex-col gap-3">
          {error && <Notice>{error}</Notice>}
          {msg && <Notice kind="ok">{msg}</Notice>}
          <Field label="Display name" value={displayName} maxLength={40} onChange={(e) => setDisplayName(e.target.value)} />
          <Field label="Bio" value={bio} maxLength={160} onChange={(e) => setBio(e.target.value)} />
          <Button loading={busy} onClick={save}>Save profile</Button>
        </div>
      </GlassCard>

      <GlassCard>
        <div className="font-semibold">Profile picture and banner</div>
        <div className="text-sm text-white/50">Uploads are not available yet. They need Firebase Storage, which requires the Blaze plan.</div>
      </GlassCard>

      {later.map((g) => (
        <GlassCard key={g}>
          <div className="font-semibold">{g}</div>
          <div className="text-sm text-white/50">Placeholder. Built in a later stage.</div>
        </GlassCard>
      ))}

      <Button variant="ghost" onClick={() => logout()}>Log out</Button>

      <GlassCard>
        <div className="font-semibold text-red-200">Delete account</div>
        <div className="mb-3 text-sm text-white/50">This permanently removes your profile and username.</div>
        {!delOpen ? (
          <Button variant="danger" onClick={() => setDelOpen(true)}>Delete my account</Button>
        ) : (
          <div className="flex flex-col gap-3">
            {delError && <Notice>{delError}</Notice>}
            <Field label="Enter your password to confirm" type="password" value={delPw} onChange={(e) => setDelPw(e.target.value)} />
            <Button variant="danger" onClick={remove} disabled={!delPw}>Permanently delete</Button>
            <Button variant="ghost" onClick={() => { setDelOpen(false); setDelPw(""); }}>Cancel</Button>
          </div>
        )}
      </GlassCard>
    </div>
  );
}
