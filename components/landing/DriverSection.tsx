import { Card } from "@/components/ui/Card";
import { Container } from "@/components/ui/Container";

type Feature = {
  title: string;
};

const features: Feature[] = [
  { title: "Aceitar entregas em 1 tap" },
  { title: "Upload de prova" },
  { title: "Geolocalização nativa" },
  { title: "JWT pronto" },
];

const CheckIcon = () => {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4" aria-hidden="true">
      <path
        fill="currentColor"
        d="M9.6 16.2 5.9 12.5l-1.4 1.4 5.1 5.1L20.5 8.1l-1.4-1.4-9.5 9.5Z"
      />
    </svg>
  );
};

export function DriverSection() {
  return (
    <section className="relative overflow-hidden bg-zinc-950 text-white">
      <div className="absolute inset-0 bg-[radial-gradient(900px_520px_at_80%_10%,rgba(249,115,22,0.20),transparent_58%),linear-gradient(to_bottom,rgba(0,0,0,0.2),rgba(0,0,0,0.9))]" />
      <Container className="relative grid items-center gap-10 py-20 lg:grid-cols-2">
        <div className="max-w-xl">
          <div className="text-xs font-semibold uppercase tracking-[0.18em] text-orange-400">
            API de driver
          </div>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
            App de driver em React Native — pronto pra plugar.
          </h2>
          <p className="mt-3 text-sm leading-7 text-white/70 sm:text-base">
            O backend já expõe todos os endpoints que o app móvel precisa: login,
            listar entregas disponíveis, aceitar, atualizar status, enviar prova.
            Você só precisa conectar a UI nativa.
          </p>

          <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2">
            {features.map((f) => (
              <div key={f.title} className="flex items-center gap-2 text-sm">
                <span className="text-orange-400">
                  <CheckIcon />
                </span>
                <span className="text-white/80">{f.title}</span>
              </div>
            ))}
          </div>
        </div>

        <Card className="border-white/10 bg-white/5 p-4 shadow-none">
          <div className="relative overflow-hidden rounded-lg border border-white/10 bg-zinc-900/40">
            <div className="aspect-[16/10] w-full bg-[radial-gradient(600px_300px_at_60%_20%,rgba(255,255,255,0.20),transparent_60%),linear-gradient(135deg,rgba(249,115,22,0.25),transparent_50%),linear-gradient(to_bottom,rgba(255,255,255,0.06),rgba(0,0,0,0.35))]" />
            <div className="absolute inset-x-0 bottom-0 p-3">
              <div className="rounded-md border border-white/10 bg-black/35 p-3 backdrop-blur">
                <div className="text-[10px] font-semibold uppercase tracking-[0.18em] text-orange-400">
                  POST /api/deliveries/:id/accept
                </div>
                <div className="mt-1 text-xs text-white/75">
                  Driver assume a entrega instantaneamente
                </div>
              </div>
            </div>
          </div>
        </Card>
      </Container>
    </section>
  );
}

