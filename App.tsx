import { Navigate, Route, Routes } from "react-router-dom";
import AppShell from "./components/AppShell";
import ChatsPage from "./pages/ChatsPage";
import ExplorePage from "./pages/ExplorePage";
import StatusPage from "./pages/StatusPage";
import SettingsPage from "./pages/SettingsPage";

export default function App() {
  return (
    <Routes>
      <Route element={<AppShell />}>
        <Route path="/" element={<Navigate to="/chats" replace />} />
        <Route path="/chats" element={<ChatsPage />} />
        <Route path="/explore" element={<ExplorePage />} />
        <Route path="/status" element={<StatusPage />} />
        <Route path="/settings" element={<SettingsPage />} />
        <Route path="*" element={<Navigate to="/chats" replace />} />
      </Route>
    </Routes>
  );
}
