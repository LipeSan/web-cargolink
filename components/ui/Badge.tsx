import type { ComponentPropsWithoutRef } from "react";

export type BadgeProps = ComponentPropsWithoutRef<"span">;

export function Badge({ className, ...props }: BadgeProps) {
  const base =
    "inline-flex items-center rounded-full border border-white/10 bg-white/5 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-white/80";
  const classes = [base, className].filter(Boolean).join(" ");
  return <span className={classes} {...props} />;
}
