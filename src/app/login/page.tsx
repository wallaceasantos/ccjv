import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { redirect } from "next/navigation";
import { lerSessao } from "@/lib/auth";
import Brand from "@/components/layout/Brand";
import LoginForm from "@/components/auth/LoginForm";

export const metadata: Metadata = {
  title: "Área administrativa",
  description:
    "Acesso restrito à liderança e à equipe da Comunidade Cristã Jesus é a Vitória.",
  robots: { index: false, follow: false },
};

export const dynamic = "force-dynamic";

export default async function LoginPage() {
  const sessao = await lerSessao();

  if (sessao) redirect("/admin/pedidos");

  return (
    <div className="grid min-h-[100svh] lg:grid-cols-2">
      <aside className="relative hidden overflow-hidden bg-ink lg:block">
        <div className="absolute inset-0">
          <Image
            src="/images/hero-worship.webp"
            alt=""
            fill
            priority
            sizes="50vw"
            className="object-cover object-center"
          />
          <div className="absolute inset-0 bg-ink/75" aria-hidden="true" />
        </div>

        <div className="relative z-10 flex h-full flex-col justify-between p-10 xl:p-14">
          <Brand tone="on-dark" priority />

          <div className="max-w-md">
            <p className="flex items-center gap-3.5 text-[10px] font-medium uppercase tracking-[0.22em] text-brass-light">
              <span className="h-px w-6 bg-brass" aria-hidden="true" />
              Área administrativa
            </p>
            <p className="mt-6 max-w-[15ch] font-display text-[clamp(2.4rem,3.4vw,3.6rem)] font-normal leading-[1.02] tracking-[-0.04em] text-ivory">
              Cuidar também é uma forma de servir.
            </p>
            <p className="mt-5 max-w-[38ch] text-sm font-light leading-relaxed text-ivory/60">
              Acesso restrito à liderança e à equipe da casa.
            </p>
          </div>

          <p className="text-[10px] uppercase tracking-[0.18em] text-ivory/40">
            Comunidade Cristã Jesus é a Vitória · Manaus
          </p>
        </div>
      </aside>

      <section className="flex min-h-[100svh] flex-col bg-ivory px-6 py-6 text-ink md:px-10 md:py-8 lg:px-14">
        <div className="flex items-center justify-between lg:hidden">
          <Brand tone="on-light" />
          <Link
            href="/"
            className="text-[10px] font-medium uppercase tracking-[0.14em] text-ink/55 transition-colors hover:text-ink"
          >
            Voltar ao site
          </Link>
        </div>

        <div className="mx-auto flex w-full max-w-[420px] flex-1 flex-col justify-center py-12">
          <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-bronze">
            Acesso restrito
          </p>
          <h1 className="mt-5 max-w-[12ch] font-display text-[clamp(2.6rem,4vw,3.6rem)] font-normal leading-[0.98] tracking-[-0.04em] text-ink">
            Painel da igreja.
          </h1>
          <p className="mt-4 max-w-[38ch] text-sm leading-relaxed text-muted-foreground">
            Entre com suas credenciais para gerenciar pedidos de oração,
            publicações e configurações.
          </p>

          <div className="mt-8">
            <LoginForm />
          </div>

          <p className="mt-8 text-xs leading-relaxed text-muted-foreground">
            Acesso destinado à liderança e à equipe administrativa.
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 text-[10px] uppercase tracking-[0.14em] text-muted-foreground">
          <span>© {Math.max(2027, new Date().getFullYear())} CCJV</span>
          <Link
            href="/"
            className="hidden transition-colors hover:text-ink lg:inline"
          >
            Voltar ao site
          </Link>
        </div>
      </section>
    </div>
  );
}
