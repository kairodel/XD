import { motion } from "framer-motion";

export default function Banner() {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.97 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5 }}
      className="shimmer relative h-36 overflow-hidden rounded-3xl border border-accent/30 md:h-44"
      style={{
        backgroundImage:
          "linear-gradient(110deg, #2a0f52, #6d28d9, #a855f7, #6d28d9, #2a0f52)",
      }}
    >
      <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
      <div className="absolute bottom-3 left-4">
        <div className="text-3xl font-extrabold tracking-tight">XD</div>
        <div className="text-xs text-white/75">Your Next Obsession</div>
      </div>
      <div className="absolute right-3 top-3 rounded-full bg-black/40 px-2 py-1 text-[10px] uppercase tracking-wider text-white/70">
        Default banner
      </div>
    </motion.div>
  );
}
