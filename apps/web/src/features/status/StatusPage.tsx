import GlassCard from "../../components/GlassCard";

export default function StatusPage() {
  return (
    <div className="flex flex-col gap-4">
      <h1 className="text-xl font-bold">Status</h1>
      <GlassCard>
        <div className="font-semibold">Friends' updates</div>
        <div className="text-sm text-white/50">Layout placeholder. Statuses arrive in Stage 6.</div>
      </GlassCard>
    </div>
  );
}
