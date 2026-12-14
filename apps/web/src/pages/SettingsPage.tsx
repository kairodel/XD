import { Settings } from "lucide-react";
import { ComingSoon, PageHeader } from "../components/ui";

export default function SettingsPage() {
  return (
    <>
      <PageHeader title="Settings" subtitle="Account, privacy and appearance" />
      <ComingSoon
        icon={Settings}
        title="Account and privacy"
        stage="Stages 2 and 7"
        items={["Edit profile", "Privacy controls", "Notifications and quiet mode", "Premium theme matching"]}
      />
    </>
  );
}
