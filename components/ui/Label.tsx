import type { ComponentPropsWithoutRef } from "react";

export type LabelProps = ComponentPropsWithoutRef<"label">;

export function Label({ className, ...props }: LabelProps) {
  const base =
    "text-[11px] font-semibold uppercase tracking-[0.16em] text-zinc-500";
  const classes = [base, className].filter(Boolean).join(" ");
  return <label className={classes} {...props} />;
}
