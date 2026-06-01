import Link from "next/link";

import { Badge } from "@/components/ui/Badge";
import { Container } from "@/components/ui/Container";
import { getButtonClassName } from "@/components/ui/Button";

export function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-zinc-950 text-white">
      <div className="absolute inset-0 bg-[radial-gradient(1100px_520px_at_75%_20%,rgba(249,115,22,0.22),transparent_60%),radial-gradient(900px_600px_at_15%_25%,rgba(255,255,255,0.10),transparent_55%),linear-gradient(to_bottom,rgba(0,0,0,0.1),rgba(0,0,0,0.85))]" />
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.06)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.06)_1px,transparent_1px)] bg-[size:48px_48px] opacity-[0.10]" />

      <Container className="relative pt-20 pb-14">
        <div className="max-w-2xl">
          <Badge className="border-white/10 bg-white/5 text-white/80">
            Operação em tempo real
          </Badge>

          <h1 className="mt-5 text-4xl font-semibold leading-[1.08] tracking-tight sm:text-6xl">
            Sua carga, do{" "}
            <span className="text-orange-500">ponto A ao Z</span>, com rastreio
            cirúrgico.
          </h1>

          <p className="mt-5 max-w-xl text-sm leading-7 text-white/70 sm:text-base">
            Plataforma de gestão de entregas para empresas que não podem perder
            prazo. Solicite, acompanhe e prove a entrega — em uma única tela.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Link
              href="/login"
              className={getButtonClassName({ variant: "primary", size: "lg" })}
            >
              Acessar painel <span aria-hidden="true">→</span>
            </Link>
            <a
              href="#como-funciona"
              className={getButtonClassName({
                variant: "outline",
                size: "lg",
                className: "border-white/15 bg-white/0 text-white hover:bg-white/10",
              })}
            >
              Como funciona
            </a>
          </div>
        </div>
      </Container>
    </section>
  );
}
