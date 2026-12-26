import Link from "next/link";
import Brand from "@/components/layout/Brand";
import InstallAppButton from "@/components/InstallAppButton";
import { api } from "@/lib/api";

const linkClass =
  "text-sm text-ivory/60 transition-colors hover:text-ivory focus-visible:text-ivory";

const headingClass =
  "text-[10px] font-medium uppercase tracking-[0.2em] text-brass-light/80";

export default function Footer() {
  const ano = Math.max(2027, new Date().getFullYear());

  return (
    <footer className="border-t border-ivory/10 bg-ink text-ivory">
      <div className="shell py-16 md:py-20">
        <div className="grid gap-12 md:grid-cols-12 md:gap-8">
          <div className="md:col-span-5">
            <Brand />
            <p className="mt-6 max-w-sm text-sm leading-relaxed text-ivory/60">
              Um lugar de fé, esperança e amor no coração de Manaus. Uma casa
              aberta para você.
            </p>
            <p className="mt-5 text-[10px] uppercase tracking-[0.18em] text-ivory/50">
              Manaus · Amazonas · 03°06′S 59°59′W
            </p>
            <div className="mt-7 flex flex-wrap gap-x-6 gap-y-2">
              <a
                href={api.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className={linkClass}
              >
                Instagram <span aria-hidden="true">↗</span>
              </a>
              <a
                href={api.social.youtube}
                target="_blank"
                rel="noopener noreferrer"
                className={linkClass}
              >
                YouTube <span aria-hidden="true">↗</span>
              </a>
              <a
                href={api.social.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className={linkClass}
              >
                Facebook <span aria-hidden="true">↗</span>
              </a>
            </div>
          </div>

          <div className="md:col-span-2">
            <p className={headingClass}>Navegar</p>
            <nav aria-label="Links do rodapé" className="mt-4 flex flex-col gap-2.5">
              <Link href="/conteudos" className={linkClass}>
                Conteúdos
              </Link>
              <Link href="/pedidos-oracao" className={linkClass}>
                Pedidos de oração
              </Link>
              <Link href="/doacoes" className={linkClass}>
                Contribua
              </Link>
              <Link href="/ao-vivo" className={linkClass}>
                Ao vivo
              </Link>
            </nav>
          </div>

          <div className="md:col-span-2">
            <p className={headingClass}>A igreja</p>
            <nav aria-label="Páginas da igreja" className="mt-4 flex flex-col gap-2.5">
              <Link href="/nossa-historia" className={linkClass}>
                Nossa história
              </Link>
              <Link href="/lideranca" className={linkClass}>
                Liderança
              </Link>
              <Link href="/agenda" className={linkClass}>
                Agenda
              </Link>
              <Link href="/eventos" className={linkClass}>
                Eventos
              </Link>
              <Link href="/contato" className={linkClass}>
                Contato
              </Link>
            </nav>
          </div>

          <div className="md:col-span-3">
            <p className={headingClass}>Onde estamos</p>
            <address className="mt-4 not-italic">
              <p className="font-display text-xl font-normal leading-tight tracking-[-0.02em] text-ivory">
                Avenida Tarumã, 1670
              </p>
              <p className="mt-1 text-sm text-ivory/60">
                Praça 14 de Janeiro
                <br />
                Manaus, AM — Brasil
              </p>
            </address>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-5 border-t border-ivory/10 pt-6 md:flex-row md:items-center md:justify-between">
          <p className="text-[10px] uppercase tracking-[0.14em] text-ivory/50">
            © {ano} Comunidade Cristã Jesus é a Vitória
          </p>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
            <Link
              href="/politica-privacidade"
              className="text-[10px] uppercase tracking-[0.14em] text-ivory/50 transition-colors hover:text-ivory"
            >
              Privacidade
            </Link>
            <Link
              href="/admin/pedidos"
              className="text-[10px] uppercase tracking-[0.14em] text-ivory/50 transition-colors hover:text-ivory"
            >
              Painel administrativo
            </Link>
            <InstallAppButton
              variant="light"
              className="h-8 border-ivory/20 px-3 text-[10px] uppercase tracking-[0.12em] text-ivory/60"
            />
          </div>
        </div>
      </div>
    </footer>
  );
}
