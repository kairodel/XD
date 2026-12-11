import { Navigate, Route, Routes } from "react-router-dom";
import AppShell from "./components/AppShell";
import ChatsPage from "./features/chats/ChatsPage";
import ExplorePage from "./features/explore/ExplorePage";
import StatusPage from "./features/status/StatusPage";
import SettingsPage from "./features/settings/SettingsPage";

export default function App() {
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
