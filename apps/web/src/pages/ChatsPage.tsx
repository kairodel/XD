import { MessageCircle } from "lucide-react";
import { ComingSoon, PageHeader } from "../components/ui";

export default function ChatsPage() {
  return (
    <>
      <div
        className="relative mx-4 mt-3 h-36 overflow-hidden rounded-3xl md:mx-8 md:h-44"
        style={{ background: "linear-gradient(120deg, #2e1065, #6d28d9 55%, #a855f7)" }}
      >
        <div className="absolute inset-0" style={{ background: "radial-gradient(18rem 8rem at 80% 0%, rgba(255,255,255,0.18), transparent)" }} />
        <p className="absolute bottom-3 left-4 text-xs text-white/70">Default purple banner. Custom banners arrive in Stage 2.</p>
      </div>
      <PageHeader title="Chats" subtitle="Private messages and joined groups" />
      <ComingSoon
        icon={MessageCircle}
        title="Conversations"
        stage="Stage 3"
        items={["Real-time private messages", "Replies, edits, reactions", "Pinned and muted chats", "Joined groups listed here"]}
      />
    </>
  );
}
