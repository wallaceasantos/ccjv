"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import * as Dialog from "@radix-ui/react-dialog";
import { ChevronDown, Lock, Menu, X } from "lucide-react";
import Brand from "@/components/layout/Brand";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { cn } from "@/lib/utils";

type NavItem = { name: string; href: string };

const mainNavigation: NavItem[] = [
  { name: "Conteúdos", href: "/conteudos" },
  { name: "Contribua", href: "/doacoes" },
  { name: "Pedidos", href: "/pedidos-oracao" },
];

const dropdownNavigation: { label: string; items: NavItem[] }[] = [
  {
    label: "A igreja",
    items: [
      { name: "História", href: "/nossa-historia" },
      { name: "Liderança", href: "/lideranca" },
      { name: "Contato", href: "/contato" },
    ],
  },
  {
    label: "Agenda",
    items: [
      { name: "Agenda semanal", href: "/agenda" },
      { name: "Eventos", href: "/eventos" },
      { name: "Calendário", href: "/calendario-2026" },
    ],
  },
];

const navLabel =
  "whitespace-nowrap text-xs font-medium uppercase tracking-[0.14em] text-ivory/75 transition-colors hover:text-ivory focus-visible:text-ivory";

export default function Header() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [isLive, setIsLive] = useState(false);

  const isActive = (href: string) =>
    pathname === href ||
    (href === "/conteudos" && pathname.startsWith("/conteudo/"));

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!isHome) {
      setScrolled(false);
      return;
    }

    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [isHome]);

  useEffect(() => {
    let ativo = true;

    const verificarLive = async () => {
      try {
        const resposta = await fetch("/api/live", { cache: "no-store" });
        if (!resposta.ok) return;
        const dados = (await resposta.json()) as { isLive?: boolean };
        if (ativo) setIsLive(Boolean(dados.isLive));
      } catch {
        // O status da live é um extra; falha silenciosa.
      }
    };

    verificarLive();
    const intervalo = setInterval(verificarLive, 120000);
    return () => {
      ativo = false;
      clearInterval(intervalo);
    };
  }, []);

  const solid = !isHome || scrolled;

  return (
    <header
      className={cn(
        "z-50 text-ivory transition-colors duration-300",
        isHome ? "fixed inset-x-0 top-0" : "sticky top-0",
        solid
          ? "border-b border-ivory/10 bg-ink/95 backdrop-blur-md"
          : "bg-transparent",
      )}
    >
      <div className="shell flex h-16 items-center justify-between gap-4 md:h-20">
        <Brand priority />

        <nav
          aria-label="Navegação principal"
          className="hidden flex-1 items-center justify-center gap-5 lg:flex xl:gap-7"
        >
          {dropdownNavigation.map((grupo) => {
            const ativo = grupo.items.some((item) => isActive(item.href));

            return (
              <DropdownMenu key={grupo.label}>
                <DropdownMenuTrigger asChild>
                  <button
                    type="button"
                    className={cn(
                      "group flex items-center gap-1.5",
                      navLabel,
                      ativo && "text-brass-light",
                    )}
                  >
                    {grupo.label}
                    <ChevronDown
                      className="h-3.5 w-3.5 transition-transform duration-200 group-data-[state=open]:rotate-180"
                      aria-hidden="true"
                    />
                  </button>
                </DropdownMenuTrigger>
                <DropdownMenuContent
                  align="start"
                  sideOffset={12}
                  className="min-w-[210px] rounded-2xl border border-ink/10 bg-card p-2 text-ink shadow-2xl"
                >
                  {grupo.items.map((item) => (
                    <DropdownMenuItem key={item.href} asChild>
                      <Link
                        href={item.href}
                        className="flex items-center justify-between rounded-xl px-3 py-2.5 text-sm text-ink/80 transition-colors focus:bg-sand focus:text-ink"
                      >
                        {item.name}
                      </Link>
                    </DropdownMenuItem>
                  ))}
                </DropdownMenuContent>
              </DropdownMenu>
            );
          })}

          {mainNavigation.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={isActive(item.href) ? "page" : undefined}
              className={cn(navLabel, isActive(item.href) && "text-brass-light")}
            >
              {item.name}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-4 lg:flex">
          <Link
            href="/admin/pedidos"
            aria-label="Acessar painel administrativo"
            title="Acessar painel administrativo"
            className="hidden items-center gap-1.5 whitespace-nowrap text-[10px] font-medium uppercase tracking-[0.14em] text-ivory/45 transition-colors hover:text-ivory xl:inline-flex"
          >
            <Lock className="h-3.5 w-3.5" aria-hidden="true" />
            Painel
          </Link>

          <Link
            href="/ao-vivo"
            aria-current={pathname === "/ao-vivo" ? "page" : undefined}
            className={cn(
              "inline-flex items-center gap-2",
              navLabel,
              pathname === "/ao-vivo" && "text-brass-light",
            )}
          >
            {isLive && (
              <span className="relative flex h-1.5 w-1.5" aria-hidden="true">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-live opacity-75 motion-reduce:hidden" />
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-live" />
              </span>
            )}
            Ao vivo
          </Link>

          <Button
            asChild
            variant="light"
            size="sm"
            className="h-9 rounded-full border-ivory/25 px-4 text-[10px] uppercase tracking-[0.16em] text-ivory hover:bg-ivory hover:text-ink"
          >
            <Link href="/contato">Visite-nos</Link>
          </Button>
        </div>

        <Dialog.Root open={mobileOpen} onOpenChange={setMobileOpen}>
          <Dialog.Trigger asChild>
            <button
              type="button"
              aria-label="Abrir menu"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-ivory/20 text-ivory transition-colors hover:bg-ivory/10 lg:hidden"
            >
              <Menu className="h-5 w-5" aria-hidden="true" />
            </button>
          </Dialog.Trigger>

          <Dialog.Portal>
            <Dialog.Overlay className="menu-overlay fixed inset-0 z-[60] bg-ink/80 backdrop-blur-sm" />
            <Dialog.Content className="menu-panel fixed inset-0 z-[70] flex h-[100dvh] flex-col overflow-y-auto bg-ink px-6 pb-10 pt-5 text-ivory md:px-10">
              <Dialog.Title className="sr-only">Menu de navegação</Dialog.Title>
              <Dialog.Description className="sr-only">
                Navegação principal, páginas da igreja, agenda e acesso administrativo.
              </Dialog.Description>

              <div className="mx-auto w-full max-w-2xl">
                <div className="flex items-center justify-between">
                  <Brand priority onClick={() => setMobileOpen(false)} />
                  <Dialog.Close asChild>
                    <button
                      type="button"
                      aria-label="Fechar menu"
                      className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-ivory/20 text-ivory transition-colors hover:bg-ivory/10"
                    >
                      <X className="h-5 w-5" aria-hidden="true" />
                    </button>
                  </Dialog.Close>
                </div>

                <nav aria-label="Navegação mobile" className="mt-10 flex flex-col">
                  {mainNavigation.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setMobileOpen(false)}
                      aria-current={isActive(item.href) ? "page" : undefined}
                      className={cn(
                        "border-b border-ivory/10 py-3.5 font-display text-3xl font-normal tracking-[-0.03em] text-ivory transition-colors hover:text-brass-light sm:text-4xl",
                        isActive(item.href) && "text-brass-light",
                      )}
                    >
                      {item.name}
                    </Link>
                  ))}

                  <Link
                    href="/ao-vivo"
                    onClick={() => setMobileOpen(false)}
                    aria-current={pathname === "/ao-vivo" ? "page" : undefined}
                    className={cn(
                      "flex items-center gap-3 border-b border-ivory/10 py-3.5 font-display text-3xl font-normal tracking-[-0.03em] text-ivory transition-colors hover:text-brass-light sm:text-4xl",
                      pathname === "/ao-vivo" && "text-brass-light",
                    )}
                  >
                    Ao vivo
                    {isLive && (
                      <span className="relative flex h-2 w-2" aria-hidden="true">
                        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-live opacity-75 motion-reduce:hidden" />
                        <span className="relative inline-flex h-2 w-2 rounded-full bg-live" />
                      </span>
                    )}
                  </Link>
                </nav>

                <div className="mt-8 grid gap-8 sm:grid-cols-2">
                  {dropdownNavigation.map((grupo) => (
                    <div key={grupo.label}>
                      <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-brass-light/80">
                        {grupo.label}
                      </p>
                      <div className="mt-3 flex flex-col">
                        {grupo.items.map((item) => (
                          <Link
                            key={item.href}
                            href={item.href}
                            onClick={() => setMobileOpen(false)}
                            aria-current={isActive(item.href) ? "page" : undefined}
                            className="py-2 text-[15px] text-ivory/70 transition-colors hover:text-ivory"
                          >
                            {item.name}
                          </Link>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-9 flex flex-col gap-5 border-t border-ivory/10 pt-6 sm:flex-row sm:items-center sm:justify-between">
                  <Button
                    asChild
                    variant="brass"
                    size="sm"
                    className="h-11 rounded-full px-5 text-[10px] uppercase tracking-[0.16em]"
                  >
                    <Link href="/contato" onClick={() => setMobileOpen(false)}>
                      Visite-nos
                    </Link>
                  </Button>
                  <Link
                    href="/admin/pedidos"
                    onClick={() => setMobileOpen(false)}
                    className="text-[11px] uppercase tracking-[0.14em] text-ivory/50 transition-colors hover:text-ivory"
                  >
                    Painel administrativo
                  </Link>
                </div>
              </div>
            </Dialog.Content>
          </Dialog.Portal>
        </Dialog.Root>
      </div>
    </header>
  );
}
