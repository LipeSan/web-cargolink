import { Card } from "@/components/ui/Card";
import { Container } from "@/components/ui/Container";
import type { ReactNode } from "react";

type Profile = {
  title: string;
  description: string;
  icon: ReactNode;
};

const IconBox = ({ children }: { children: ReactNode }) => {
  return (
    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-orange-500/10 text-orange-600">
      {children}
    </div>
  );
};

const profiles: Profile[] = [
  {
    title: "Cliente",
    description:
      "Crie solicitações com coleta, entrega, veículo e responsável. Acompanhe pelo dashboard.",
    icon: (
      <IconBox>
        <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true">
          <path
            fill="currentColor"
            d="M12 2a5 5 0 0 1 5 5v1h1a3 3 0 0 1 3 3v7a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4v-7a3 3 0 0 1 3-3h1V7a5 5 0 0 1 5-5Zm3 6V7a3 3 0 0 0-6 0v1h6Zm-8 2H6a1 1 0 0 0-1 1v7a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-7a1 1 0 0 0-1-1H7Z"
          />
        </svg>
      </IconBox>
    ),
  },
  {
    title: "Driver",
    description:
      "Receba entregas disponíveis, aceite com um clique, atualize status e envie prova de entrega.",
    icon: (
      <IconBox>
        <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true">
          <path
            fill="currentColor"
            d="M12 3a7 7 0 0 1 7 7c0 2.5-1.3 4.7-3.3 6a4.5 4.5 0 0 1 2.3 4v1h-2v-1a2.5 2.5 0 0 0-2.5-2.5h-3A2.5 2.5 0 0 0 8 20v1H6v-1a4.5 4.5 0 0 1 2.3-4A6.98 6.98 0 0 1 5 10a7 7 0 0 1 7-7Zm0 2a5 5 0 1 0 0 10a5 5 0 0 0 0-10Z"
          />
        </svg>
      </IconBox>
    ),
  },
  {
    title: "Admin",
    description:
      "Visão completa da operação: KPIs, todos os usuários, frota e cadastro de tipos de veículo.",
    icon: (
      <IconBox>
        <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true">
          <path
            fill="currentColor"
            d="M12 2l8 4v6c0 5-3.4 9.4-8 10c-4.6-.6-8-5-8-10V6l8-4Zm0 2.2L6 6.6v5.4c0 4 2.5 7.4 6 8c3.5-.6 6-4 6-8V6.6l-6-2.4Zm-1 4.8h2v6h-2V9Zm0 8h2v2h-2v-2Z"
          />
        </svg>
      </IconBox>
    ),
  },
];

export function ProfilesSection() {
  return (
    <section
      id="como-funciona"
      className="relative overflow-hidden bg-zinc-50"
    >
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(0,0,0,0.04)_1px,transparent_1px),linear-gradient(to_bottom,rgba(0,0,0,0.04)_1px,transparent_1px)] bg-[size:48px_48px] opacity-60" />
      <Container className="relative py-20">
        <div className="max-w-2xl">
          <div className="text-xs font-semibold uppercase tracking-[0.18em] text-orange-600">
            Como funciona
          </div>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight text-zinc-950 sm:text-4xl">
            Três perfis. Uma operação fluida.
          </h2>
          <p className="mt-3 text-sm leading-7 text-zinc-500 sm:text-base">
            Cliente solicita, driver aceita e executa, admin acompanha tudo. Cada
            perfil tem sua tela — e todos compartilham a mesma fonte de verdade.
          </p>
        </div>

        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {profiles.map((p) => (
            <Card key={p.title} className="p-6">
              {p.icon}
              <div className="mt-4 text-sm font-semibold text-zinc-950">
                {p.title}
              </div>
              <p className="mt-2 text-sm leading-6 text-zinc-500">
                {p.description}
              </p>
            </Card>
          ))}
        </div>
      </Container>
    </section>
  );
}
