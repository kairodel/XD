import GlassCard from "../../components/GlassCard";

const groups = ["Account", "Privacy", "Notifications", "Theme", "Premium"];

export default function SettingsPage() {
  return (
    <div className="flex flex-col gap-4">
      <h1 className="text-xl font-bold">Settings</h1>
      {groups.map((g, i) => (
        <GlassCard key={g} delay={i * 0.06}>
          <div className="font-semibold">{g}</div>
          <div className="text-sm text-white/50">Layout placeholder. Built in Stages 2 and 7.</div>
        </GlassCard>
      ))}
    </div>
  );
}
