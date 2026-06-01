import type { Metadata } from "next";

import { LoginForm } from "@/components/auth/LoginForm";
import { LoginHero } from "@/components/auth/LoginHero";
import { LoginShell } from "@/components/auth/LoginShell";

export const metadata: Metadata = {
  title: "Entrar | Cargolink",
};

export default function LoginPage() {
  return (
    <LoginShell>
      <LoginHero />
      <LoginForm />
    </LoginShell>
  );
}
