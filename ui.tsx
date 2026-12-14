import type { ReactNode } from "react";
import type { LucideIcon } from "lucide-react";

export function PageHeader({ title, subtitle, action }: { title: string; subtitle?: string; action?: ReactNode }) {
  return (
    <header className="flex items-end justify-between gap-3 px-4 pt-5 pb-3 md:px-8 md:pt-8">
      <div>
        <h1 className="text-2xl font-bold tracking-tight md:text-3xl">{title}</h1>
        {subtitle && <p className="mt-1 text-sm text-violet-200/60">{subtitle}</p>}
      </div>
      {action}
    </header>
  );
}

export function ComingSoon({ icon: Icon, title, items, stage }: { icon: LucideIcon; title: string; items: string[]; stage: string }) {
  return (
    <section className="glass mx-4 mt-2 rounded-3xl p-6 md:mx-8">
      <div className="flex items-center gap-3">
        <span className="grid h-11 w-11 place-items-center rounded-2xl" style={{ background: "var(--xd-accent-soft)" }}>
          <Icon size={22} style={{ color: "var(--xd-accent)" }} />
        </span>
        <div>
          <h2 className="font-semibold">{title}</h2>
          <p className="text-xs text-violet-200/60">Arrives in {stage}. Layout preview only, not a working feature yet.</p>
        </div>
      </div>
      <ul className="mt-5 grid gap-2 text-sm text-violet-100/80 sm:grid-cols-2">
        {items.map((i) => (
          <li key={i} className="rounded-xl border border-white/5 bg-white/[0.03] px-3 py-2">{i}</li>
        ))}
      </ul>
    </section>
  );
}
