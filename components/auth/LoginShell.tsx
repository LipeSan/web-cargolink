import type { ReactNode } from "react";

export function LoginShell({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-[100svh] w-full bg-white">
      <div className="flex w-full flex-col lg:flex-row">{children}</div>
    </div>
  );
}
