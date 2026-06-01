import type { ComponentPropsWithoutRef } from "react";

export type ContainerProps = ComponentPropsWithoutRef<"div">;

export function Container({ className, ...props }: ContainerProps) {
  const classes = ["mx-auto w-full max-w-6xl px-6", className]
    .filter(Boolean)
    .join(" ");
  return <div className={classes} {...props} />;
}
