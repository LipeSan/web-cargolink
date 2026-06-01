export function LoginHero() {
  return (
    <section className="relative hidden flex-1 overflow-hidden bg-zinc-950 lg:flex">
      <div className="absolute inset-0 bg-[radial-gradient(1200px_600px_at_20%_20%,rgba(255,255,255,0.12),transparent_60%),radial-gradient(900px_500px_at_70%_30%,rgba(249,115,22,0.18),transparent_55%),linear-gradient(to_bottom,rgba(0,0,0,0.1),rgba(0,0,0,0.8))]" />
      <div className="relative flex w-full flex-col justify-between p-10 text-white">
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-md bg-orange-500 text-sm font-semibold">
            CL
          </div>
          <div className="leading-tight">
            <div className="text-sm font-semibold tracking-wide">CARGOLINK</div>
            <div className="text-xs text-white/70">LOGÍSTICA SOB DEMANDA</div>
          </div>
        </div>

        <div className="max-w-xl space-y-3">
          <div className="text-xs font-semibold uppercase tracking-[0.18em] text-orange-400">
            Operação 24/7
          </div>
          <h1 className="text-4xl font-semibold leading-tight tracking-tight">
            Centenas de entregas. Uma única dashboard.
          </h1>
        </div>
      </div>
    </section>
  );
}
