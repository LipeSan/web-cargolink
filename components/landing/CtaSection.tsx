import Link from "next/link";

import { Container } from "@/components/ui/Container";
import { getButtonClassName } from "@/components/ui/Button";

export function CtaSection() {
  return (
    <section className="bg-orange-500 text-white">
      <Container className="py-16 text-center">
        <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
          Acesso somente para usuários autorizados
        </h2>
        <p className="mx-auto mt-3 max-w-2xl text-sm leading-7 text-white/85 sm:text-base">
          As contas de clientes e drivers são cadastradas pelo administrador da
          operação. Já tem login? Entre agora.
        </p>
        <div className="mt-8 flex justify-center">
          <Link
            href="/login"
            className={getButtonClassName({
              variant: "dark",
              size: "lg",
              className: "px-6",
            })}
          >
            Entrar no painel <span aria-hidden="true">→</span>
          </Link>
        </div>
      </Container>
    </section>
  );
}

