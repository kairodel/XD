import { Navigate, Route, Routes } from "react-router-dom";
import AppShell from "./components/AppShell";
import { useAuth } from "./features/auth/AuthContext";
import { LoginPage, RegisterPage, ResetPage } from "./features/auth/AuthPages";
import VerifyEmailPage from "./features/auth/VerifyEmailPage";
import ChatsPage from "./features/chats/ChatsPage";
import ExplorePage from "./features/explore/ExplorePage";
import StatusPage from "./features/status/StatusPage";
import SettingsPage from "./features/settings/SettingsPage";

function Splash() {
  return (
    <div className="flex h-full items-center justify-center">
      <div className="animate-pulse text-5xl font-extrabold neon-text">XD</div>
    </div>
  );
}

export default function App() {
  const { user, loading, verified } = useAuth();

  if (loading) return <Splash />;

  if (!user) {
    return (
      <Routes>
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/reset" element={<ResetPage />} />
        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
    );
  }

  if (!verified) return <VerifyEmailPage />;

  return (
    <Routes>
      <Route element={<AppShell />}>
        <Route path="/chats" element={<ChatsPage />} />
        <Route path="/explore" element={<ExplorePage />} />
        <Route path="/status" element={<StatusPage />} />
        <Route path="/settings" element={<SettingsPage />} />
        <Route path="*" element={<Navigate to="/chats" replace />} />
      </Route>
    </Routes>
  );
}
