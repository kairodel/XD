import type { ButtonHTMLAttributes, InputHTMLAttributes, ReactNode } from "react";

type FieldProps = { label: string } & InputHTMLAttributes<HTMLInputElement>;

export function Field({ label, ...props }: FieldProps) {
  return (
    <label className="block">
      <span className="mb-1 block text-xs text-white/60">{label}</span>
      <input
        {...props}
        className="w-full rounded-2xl border border-accent/25 bg-surface/60 px-4 py-3 text-white outline-none placeholder:text-white/30 focus:border-accent focus:shadow-neon"
      />
    </label>
  );
}

type BtnProps = {
  loading?: boolean;
  variant?: "primary" | "ghost" | "danger";
  children: ReactNode;
} & ButtonHTMLAttributes<HTMLButtonElement>;

export function Button({ loading, variant = "primary", children, disabled, ...props }: BtnProps) {
  const styles = {
    primary: "bg-gradient-to-r from-accent to-accent2 text-white shadow-neon",
    ghost: "glass text-white/80",
    danger: "border border-red-500/50 bg-red-500/15 text-red-200",
  }[variant];
  return (
    <button
      {...props}
      disabled={disabled || loading}
      className={`w-full rounded-2xl px-4 py-3 font-semibold transition active:scale-[0.98] disabled:opacity-50 ${styles}`}
    >
      {loading ? "Please wait..." : children}
    </button>
  );
}

export function Notice({ kind = "error", children }: { kind?: "error" | "ok"; children: ReactNode }) {
  const c = kind === "error" ? "border-red-500/40 bg-red-500/10 text-red-200" : "border-emerald-500/40 bg-emerald-500/10 text-emerald-200";
  return <div className={`rounded-2xl border px-4 py-3 text-sm ${c}`}>{children}</div>;
}
