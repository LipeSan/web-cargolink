import { Button } from "@/components/ui/Button";
import { Divider } from "@/components/ui/Divider";
import { Input } from "@/components/ui/Input";
import { Label } from "@/components/ui/Label";

const GoogleIcon = () => {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 48 48"
      className="h-4 w-4"
      focusable="false"
    >
      <path
        fill="#FFC107"
        d="M43.611 20.083H42V20H24v8h11.303C33.653 32.659 29.188 36 24 36c-6.627 0-12-5.373-12-12s5.373-12 12-12c3.059 0 5.842 1.154 7.961 3.039l5.657-5.657C34.04 6.053 29.268 4 24 4 12.955 4 4 12.955 4 24s8.955 20 20 20 20-8.955 20-20c0-1.341-.138-2.651-.389-3.917z"
      />
      <path
        fill="#FF3D00"
        d="M6.306 14.691l6.571 4.819C14.655 15.108 18.961 12 24 12c3.059 0 5.842 1.154 7.961 3.039l5.657-5.657C34.04 6.053 29.268 4 24 4 16.318 4 9.656 8.337 6.306 14.691z"
      />
      <path
        fill="#4CAF50"
        d="M24 44c5.09 0 9.776-1.949 13.319-5.124l-6.149-5.202C29.199 35.091 26.715 36 24 36c-5.167 0-9.619-3.317-11.283-7.946l-6.522 5.025C9.505 39.556 16.227 44 24 44z"
      />
      <path
        fill="#1976D2"
        d="M43.611 20.083H42V20H24v8h11.303a11.99 11.99 0 0 1-4.133 5.674l.003-.002 6.149 5.202C36.853 39.208 44 34 44 24c0-1.341-.138-2.651-.389-3.917z"
      />
    </svg>
  );
};

export function LoginForm() {
  return (
    <section className="flex w-full flex-1 items-center justify-center bg-white px-6 py-12 lg:max-w-[560px] lg:px-16">
      <div className="w-full max-w-sm">
        <div className="space-y-2">
          <div className="text-xs font-semibold uppercase tracking-[0.18em] text-zinc-500">
            Entrar
          </div>
          <h2 className="text-3xl font-semibold tracking-tight text-zinc-950">
            Bem-vindo de volta.
          </h2>
          <p className="text-sm leading-6 text-zinc-500">
            Acesse seu painel para acompanhar entregas.
          </p>
        </div>

        <div className="mt-8 space-y-6">
          <Button variant="outline" size="lg" className="w-full font-medium">
            <GoogleIcon />
            Continuar com Google
          </Button>

          <Divider>ou com email</Divider>

          <form className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                name="email"
                type="email"
                autoComplete="email"
                placeholder="voce@empresa.com"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="password">Senha</Label>
              <Input
                id="password"
                name="password"
                type="password"
                autoComplete="current-password"
                placeholder="••••••••"
              />
            </div>

            <Button type="submit" size="lg" className="mt-2 w-full gap-2">
              Entrar <span aria-hidden="true">→</span>
            </Button>
          </form>

          <p className="text-xs leading-5 text-zinc-500">
            Acesso restrito. Apenas usuários cadastrados pelo administrador podem
            entrar.
          </p>
        </div>
      </div>
    </section>
  );
}
