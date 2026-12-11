import GlassCard from "../../components/GlassCard";

export default function ExplorePage() {
  return (
    <div className="flex flex-col gap-4">
      <h1 className="text-xl font-bold">Explore</h1>
      <GlassCard>
        <div className="font-semibold">Group discovery</div>
        <div className="text-sm text-white/50">Layout placeholder. Groups arrive in Stage 5.</div>
      </GlassCard>
    </div>
  );
}
