import Banner from "../../components/Banner";
import GlassCard from "../../components/GlassCard";

const sample = ["Sample chat one", "Sample chat two", "Sample chat three"];

export default function ChatsPage() {
  return (
    <div className="flex flex-col gap-4">
      <Banner />
      <h1 className="text-xl font-bold">Chats</h1>
      {sample.map((s, i) => (
        <GlassCard key={s} delay={i * 0.08}>
          <div className="font-semibold">{s}</div>
          <div className="text-sm text-white/50">Layout placeholder. Messaging arrives in Stage 3.</div>
        </GlassCard>
      ))}
    </div>
  );
}
