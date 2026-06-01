import type { ReactNode } from "react";

export function Divider({ children }: { children?: ReactNode }) {
  return (
    <div className="flex items-center gap-4">
      <div className="h-px flex-1 bg-zinc-200" />
      {children ? (
        <div className="text-[11px] font-semibold uppercase tracking-[0.16em] text-zinc-400">
          {children}
        </div>
      ) : null}
      <div className="h-px flex-1 bg-zinc-200" />
    </div>
  );
}
