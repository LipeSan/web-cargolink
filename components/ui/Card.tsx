import type { ComponentPropsWithoutRef } from "react";

export type CardProps = ComponentPropsWithoutRef<"div">;

export function Card({ className, ...props }: CardProps) {
  const base =
    "rounded-xl border border-zinc-200 bg-white shadow-sm shadow-zinc-950/5";
  const classes = [base, className].filter(Boolean).join(" ");
  return <div className={classes} {...props} />;
}
