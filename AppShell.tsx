import { AnimatePresence, motion } from "framer-motion";
import { Compass, MessageCircle, Settings, CircleDot } from "lucide-react";
import { NavLink, Outlet, useLocation } from "react-router-dom";

const items = [
  { to: "/chats", label: "Chats", Icon: MessageCircle },
  { to: "/explore", label: "Explore", Icon: Compass },
  { to: "/status", label: "Status", Icon: CircleDot },
  { to: "/settings", label: "Settings", Icon: Settings },
];

function NavItem({ to, label, Icon, side }: { to: string; label: string; Icon: typeof Settings; side?: boolean }) {
  return (
    <NavLink to={to} className="relative">
      {({ isActive }) => (
        <div
          className={`relative flex items-center gap-3 rounded-2xl px-3 py-2 transition-colors ${
            side ? "flex-row" : "flex-col gap-1"
          } ${isActive ? "text-white" : "text-white/50 hover:text-white/80"}`}
        >
          {isActive && (
            <motion.div
              layoutId={side ? "pill-side" : "pill-bottom"}
              className="absolute inset-0 rounded-2xl bg-accent/20 shadow-neon"
              transition={{ type: "spring", stiffness: 380, damping: 30 }}
            />
          )}
          <Icon className="relative h-6 w-6" />
          <span className="relative text-xs font-medium md:text-sm">{label}</span>
        </div>
      )}
    </NavLink>
  );
}

export default function AppShell() {
  const location = useLocation();
  return (
    <div className="relative flex h-full overflow-hidden">
      <motion.div
        aria-hidden
        className="pointer-events-none absolute -left-24 -top-24 h-72 w-72 rounded-full bg-accent/30 blur-3xl"
        animate={{ x: [0, 40, 0], y: [0, 30, 0] }}
        transition={{ duration: 14, repeat: Infinity }}
      />
      <motion.div
        aria-hidden
        className="pointer-events-none absolute -bottom-24 -right-24 h-80 w-80 rounded-full bg-accent2/20 blur-3xl"
        animate={{ x: [0, -40, 0], y: [0, -30, 0] }}
        transition={{ duration: 16, repeat: Infinity }}
      />

      <aside
        className="glass relative z-10 hidden w-56 flex-col gap-2 border-y-0 border-l-0 p-4 md:flex"
        style={{ paddingTop: "calc(1rem + var(--safe-top))" }}
      >
        <div className="mb-4 px-3 text-2xl font-extrabold neon-text">XD</div>
        {items.map((i) => (
          <NavItem key={i.to} {...i} side />
        ))}
      </aside>

      <main className="relative z-10 flex-1 overflow-y-auto pb-28 md:pb-6" style={{ paddingTop: "var(--safe-top)" }}>
        <AnimatePresence mode="wait">
          <motion.div
            key={location.pathname}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.22 }}
            className="mx-auto w-full max-w-3xl p-4"
          >
            <Outlet />
          </motion.div>
        </AnimatePresence>
      </main>

      <nav
        className="glass fixed inset-x-3 z-20 flex justify-around rounded-3xl p-1.5 md:hidden"
        style={{ bottom: "calc(0.75rem + var(--safe-bottom))" }}
      >
        {items.map((i) => (
          <NavItem key={i.to} {...i} />
        ))}
      </nav>
    </div>
  );
}
