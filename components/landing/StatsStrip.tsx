import { Container } from "@/components/ui/Container";

type Stat = {
  value: string;
  label: string;
};

const stats: Stat[] = [
  { value: "98%", label: "Taxa de entrega no prazo" },
  { value: "< 8min", label: "Tempo médio de aceite" },
  { value: "4 tipos", label: "Veículos: moto, carro, van, caminhão" },
  { value: "24/7", label: "Cobertura operacional" },
];

export function StatsStrip() {
  return (
    <section className="bg-zinc-950 text-white">
      <Container>
        <div className="grid grid-cols-2 border-t border-white/10 md:grid-cols-4">
          {stats.map((s, idx) => (
            <div
              key={s.value}
              className={[
                "px-6 py-6",
                idx % 2 === 1 ? "border-l border-white/10" : "",
                idx >= 2 ? "border-t border-white/10 md:border-t-0" : "",
                idx > 0 && idx < 4 ? "md:border-l md:border-white/10" : "",
              ]
                .filter(Boolean)
                .join(" ")}
            >
              <div className="text-sm font-semibold tracking-tight text-white">
                {s.value}
              </div>
              <div className="mt-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-white/50">
                {s.label}
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
