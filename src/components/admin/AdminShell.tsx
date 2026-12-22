"use client";

import type { ReactNode } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { LogOut } from "lucide-react";
import { toast } from "sonner";
import Brand from "@/components/layout/Brand";
import { authService } from "@/services/auth.service";
import { cn } from "@/lib/utils";

const NAV = [
  { href: "/admin/pedidos", label: "Pedidos de oração", short: "Pedidos" },
  { href: "/admin/publicacoes", label: "Publicações", short: "Publicações" },
  { href: "/admin/configuracoes", label: "Configurações", short: "Configurações" },
];

export default function AdminShell({
  usuario,
  children,
}: {
  usuario: string;
  children: ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();

  const estaAtivo = (href: string) =>
    pathname === href || pathname.startsWith(`${href}/`);

  const sair = async () => {
    await authService.logout();
    toast.info("Sessão encerrada.");
    router.push("/login");
    router.refresh();
  };

  return (
    <div className="min-h-[100svh] bg-ivory text-ink lg:grid lg:grid-cols-[18rem_1fr]">
      <aside className="hidden bg-ink text-ivory lg:sticky lg:top-0 lg:flex lg:h-[100svh] lg:flex-col lg:p-7">
        <Brand
          tone="on-dark"
          href="/admin/pedidos"
          ariaLabel="Painel administrativo da igreja"
          priority
        />

        <p className="mt-9 text-[10px] font-medium uppercase tracking-[0.18em] text-ivory/35">
          Painel administrativo
        </p>

        <nav aria-label="Navegação do painel" className="mt-5 flex flex-col">
          {NAV.map((item, index) => {
            const ativo = estaAtivo(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={ativo ? "page" : undefined}
                className={cn(
                  "group flex items-baseline gap-4 border-b border-ivory/10 py-4 transition-colors",
                  ativo ? "text-ivory" : "text-ivory/50 hover:text-ivory",
                )}
              >
                <span
                  className={cn(
                    "font-display text-[10px] uppercase tracking-[0.15em]",
                    ativo ? "text-brass-light" : "text-ivory/25",
                  )}
                >
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="font-display text-[1.35rem] font-normal leading-none tracking-[-0.02em]">
                  {item.label}
                </span>
              </Link>
            );
          })}
        </nav>

        <div className="mt-auto space-y-5 border-t border-ivory/10 pt-5">
          <div>
            <p className="text-[10px] uppercase tracking-[0.16em] text-ivory/35">
              Sessão
            </p>
            <p className="mt-1 font-display text-xl font-normal text-ivory">
              {usuario || "Administração"}
            </p>
          </div>

          <div className="flex flex-col gap-3 text-[10px] uppercase tracking-[0.15em]">
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-ivory/55 transition-colors hover:text-ivory"
            >
              <span aria-hidden="true">↗</span>
              Ver site
            </Link>
            <button
              type="button"
              onClick={sair}
              className="inline-flex items-center gap-2 text-left text-ivory/55 transition-colors hover:text-ivory"
            >
              <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
              Sair
            </button>
          </div>
        </div>
      </aside>

      <div className="min-w-0">
        <header className="border-b border-ink/10 bg-ink px-5 py-4 text-ivory lg:hidden">
          <div className="flex items-center justify-between gap-3">
            <Brand
              tone="on-dark"
              href="/admin/pedidos"
              ariaLabel="Painel administrativo da igreja"
            />
            <div className="flex shrink-0 items-center gap-4">
              <Link
                href="/"
                className="inline-flex items-center gap-1 text-[10px] font-medium uppercase tracking-[0.14em] text-ivory/55 transition-colors hover:text-ivory"
              >
                Ver site
                <span aria-hidden="true">↗</span>
              </Link>
              <button
                type="button"
                onClick={sair}
                className="inline-flex items-center gap-1.5 text-[10px] font-medium uppercase tracking-[0.14em] text-ivory/60 transition-colors hover:text-ivory"
              >
                <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
                Sair
              </button>
            </div>
          </div>

          <nav
            aria-label="Navegação do painel"
            className="mt-4 flex gap-6 overflow-x-auto pb-1"
          >
            {NAV.map((item) => {
              const ativo = estaAtivo(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={ativo ? "page" : undefined}
                  className={cn(
                    "whitespace-nowrap border-b-2 pb-1 text-[10px] font-medium uppercase tracking-[0.14em] transition-colors",
                    ativo
                      ? "border-brass text-ivory"
                      : "border-transparent text-ivory/45 hover:text-ivory",
                  )}
                >
                  {item.short}
                </Link>
              );
            })}
          </nav>
        </header>

        <div className="px-5 py-8 md:px-8 md:py-10 lg:px-12 lg:py-12">
          {children}
        </div>
      </div>
    </div>
  );
}
