import type { ComponentPropsWithoutRef } from "react";

export type ButtonVariant = "primary" | "outline" | "ghost" | "dark";
export type ButtonSize = "md" | "lg";

export type ButtonProps = ComponentPropsWithoutRef<"button"> & {
  variant?: ButtonVariant;
  size?: ButtonSize;
};

export function getButtonClassName({
  variant = "primary",
  size = "md",
  className,
}: {
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
}) {
  const base =
    "inline-flex items-center justify-center gap-2 rounded-md text-sm font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-orange-500/30 disabled:opacity-60 disabled:pointer-events-none";

  const sizes: Record<ButtonSize, string> = {
    md: "h-10 px-4",
    lg: "h-11 px-4",
  };

  const variants: Record<ButtonVariant, string> = {
    primary: "bg-orange-500 text-white hover:bg-orange-600",
    outline: "border border-zinc-200 bg-white text-zinc-900 hover:bg-zinc-50",
    ghost: "bg-transparent text-zinc-900 hover:bg-zinc-100",
    dark: "bg-zinc-950 text-white hover:bg-zinc-900",
  };

  return [base, sizes[size], variants[variant], className]
    .filter(Boolean)
    .join(" ");
}

export function Button({
  className,
  variant = "primary",
  size = "md",
  type = "button",
  ...props
}: ButtonProps) {
  const classes = getButtonClassName({ variant, size, className });

  return <button type={type} className={classes} {...props} />;
}
