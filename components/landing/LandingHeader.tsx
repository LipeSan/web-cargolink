import Link from "next/link";

import { Container } from "@/components/ui/Container";
import { getButtonClassName } from "@/components/ui/Button";

export function LandingHeader() {
  return (
    <header className="absolute inset-x-0 top-0 z-10">
      <Container className="flex h-16 items-center justify-between">
        <Link href="/" className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-md bg-orange-500 text-sm font-semibold text-white">
            CL
          </div>
          <div className="leading-tight">
            <div className="text-sm font-semibold tracking-wide text-white">
              CARGOLINK
            </div>
            <div className="text-xs text-white/60">LOGÍSTICA SOB DEMANDA</div>
          </div>
        </Link>

        <Link
          href="/login"
          className={getButtonClassName({
            variant: "primary",
            size: "md",
            className: "h-9 px-4 text-xs font-semibold",
          })}
        >
          Entrar <span aria-hidden="true">→</span>
        </Link>
      </Container>
    </header>
  );
}
