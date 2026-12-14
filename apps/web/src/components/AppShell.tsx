import { NavLink, Outlet, useLocation } from "react-router-dom";
import { Compass, MessageCircle, Settings, CircleDot } from "lucide-react";

const NAV = [
  { to: "/chats", label: "Chats", icon: MessageCircle },
  { to: "/explore", label: "Explore", icon: Compass },
  { to: "/status", label: "Status", icon: CircleDot },
  { to: "/settings", label: "Settings", icon: Settings },
];

function Logo() {
  return (
    <div className="flex items-center gap-2">
      <span className="neon-btn grid h-9 w-9 place-items-center rounded-xl text-sm font-extrabold text-white">XD</span>
      <span className="hidden text-sm font-semibold text-violet-100/80 md:block">Your Next Obsession</span>
    </div>
  );
}

export default function AppShell() {
  const location = useLocation();
  return (
    <div className="xd-bg flex h-full flex-col md:flex-row">
      <aside className="glass hidden w-64 shrink-0 flex-col gap-6 border-y-0 border-l-0 p-5 md:flex">
        <Logo />
        <nav className="flex flex-col gap-1">
          {NAV.map(({ to, label, icon: Icon }) => (
            <NavLink
              key={to}
              to={to}
              className={({ isActive }) =>
                "flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-medium transition " +
                (isActive ? "text-white" : "text-violet-200/60 hover:bg-white/5 hover:text-white")
              }
              style={({ isActive }) => (isActive ? { background: "var(--xd-accent-soft)", boxShadow: "inset 0 0 0 1px var(--xd-border)" } : undefined)}
            >
              <Icon size={20} />
              {label}
            </NavLink>
          ))}
        </nav>
      </aside>

      <div className="flex min-h-0 flex-1 flex-col">
        <div className="flex items-center justify-between px-4 md:hidden" style={{ paddingTop: "calc(var(--safe-top) + 12px)" }}>
          <Logo />
        </div>
        <main key={location.pathname} className="page-enter min-h-0 flex-1 overflow-y-auto pb-28 md:pb-8">
          <div className="mx-auto w-full max-w-3xl">
            <Outlet />
          </div>
        </main>
      </div>

      <nav
        className="glass fixed inset-x-3 z-20 flex justify-around rounded-3xl p-1.5 md:hidden"
        style={{ bottom: "calc(var(--safe-bottom) + 10px)" }}
      >
        {NAV.map(({ to, label, icon: Icon }) => (
          <NavLink
            key={to}
            to={to}
            className={({ isActive }) =>
              "flex flex-1 flex-col items-center gap-0.5 rounded-2xl py-2 text-[11px] font-medium transition " +
              (isActive ? "text-white" : "text-violet-200/50")
            }
            style={({ isActive }) => (isActive ? { background: "var(--xd-accent-soft)" } : undefined)}
          >
            <Icon size={21} />
            {label}
          </NavLink>
        ))}
      </nav>
    </div>
  );
}
