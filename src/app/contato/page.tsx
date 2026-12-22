import type { Metadata } from "next";
import Link from "next/link";
import PageIntro from "@/components/layout/PageIntro";

export const metadata: Metadata = {
  title: "Contato",
  description:
    "Venha nos visitar: endereço, mapa e horários da Comunidade Cristã Jesus é a Vitória em Manaus.",
  alternates: { canonical: "/contato" },
};

const ENDERECO =
  "Avenida Tarumã, 1670, Praça 14 de Janeiro, Manaus - AM";
const MAPS_URL = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(ENDERECO)}`;

const HORARIOS = [
  { dia: "Domingo", titulo: "Escola Bíblica Dominical", hora: "08h20" },
  { dia: "Domingo", titulo: "Culto de Celebração", hora: "18h30" },
  { dia: "Terça-feira", titulo: "Tarde da Vitória", hora: "15h00" },
  { dia: "Quinta-feira", titulo: "Culto de Cura e Libertação", hora: "19h00" },
  { dia: "Sábado", titulo: "Campanha do Resgate", hora: "19h00" },
];

const MAPA_EMBED =
  "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3984.0066754815535!2d-59.99999999999999!3d-3.1!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zM8KwMDYnMDAuMCJTIDU5wrA1OScyNy4wIlc!5e0!3m2!1spt-BR!2sbr!4v1640000000000!5m2!1spt-BR!2sbr&q=Avenida+Tarum%C3%A3,+1670,+Pra%C3%A7a+14+de+Janeiro,+Manaus+-+AM";

export default function Contato() {
  return (
    <>
      <PageIntro
        tone="ink"
        eyebrow="Contato — Visite-nos"
        title={
          <>
            Venha nos <em>visitar.</em>
          </>
        }
        description="Você é sempre bem-vindo em nossa casa de oração. Estaremos aqui para receber você."
        aside={
          <div>
            <p className="flex items-center gap-3.5 text-[10px] font-medium uppercase tracking-[0.22em] text-brass-light">
              <span className="h-px w-6 bg-brass" aria-hidden="true" />
              Onde estamos
            </p>
            <address className="mt-6 font-display text-[clamp(2rem,3.2vw,3rem)] font-normal not-italic leading-[1.1] tracking-[-0.03em] text-ivory">
              Avenida Tarumã, 1670
              <br />
              Praça 14 de Janeiro
              <br />
              Manaus, AM
            </address>

            <Link
              href={MAPS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="hover-arrow mt-6 inline-flex items-center gap-2 border-b border-ivory/30 pb-1 text-[11px] font-medium uppercase tracking-[0.15em] text-ivory transition-colors hover:border-ivory hover:text-brass-light"
            >
              Abrir no Google Maps
              <span aria-hidden="true" className="hover-arrow-target">
                ↗
              </span>
            </Link>
          </div>
        }
      />

      <section className="bg-ivory py-24 text-ink md:py-32">
        <div className="shell">
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-5">
              <p className="flex items-center gap-3.5 text-[10px] font-medium uppercase tracking-[0.22em] text-bronze">
                <span className="h-px w-6 bg-bronze/65" aria-hidden="true" />
                Visita
              </p>
              <h2 className="mt-5 max-w-[12ch] font-display text-[clamp(2.5rem,4.4vw,4rem)] font-normal leading-[0.98] tracking-[-0.038em] text-ink">
                Quando nos encontramos.
              </h2>
              <p className="mt-5 max-w-[38ch] text-[15.5px] leading-[1.75] text-muted-foreground">
                A casa está aberta em vários momentos da semana. Consulte os
                horários abaixo e venha como está.
              </p>

              <div className="mt-10 border-t border-ink/10 pt-6">
                <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-bronze">
                  Horários principais
                </p>
                <ul className="mt-4">
                  {HORARIOS.map((item) => (
                    <li
                      key={`${item.dia}-${item.titulo}`}
                      className="flex items-baseline justify-between gap-4 border-b border-ink/10 py-3"
                    >
                      <div>
                        <span className="text-[9.5px] uppercase tracking-[0.16em] text-bronze">
                          {item.dia}
                        </span>
                        <p className="mt-1 font-display text-lg font-normal leading-tight tracking-[-0.02em] text-ink">
                          {item.titulo}
                        </p>
                      </div>
                      <span className="shrink-0 font-display text-xl font-normal tabular-nums text-ink">
                        {item.hora}
                      </span>
                    </li>
                  ))}
                </ul>

                <Link
                  href="/agenda"
                  className="hover-arrow mt-6 inline-flex items-center gap-2 border-b border-ink/25 pb-1 text-[11px] font-medium uppercase tracking-[0.12em] text-ink transition-colors hover:border-ink"
                >
                  Ver agenda completa
                  <span aria-hidden="true" className="hover-arrow-target">
                    ↗
                  </span>
                </Link>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="lg:sticky lg:top-28">
                <div className="relative aspect-square overflow-hidden rounded-2xl border border-ink/10 bg-sand">
                  <iframe
                    src={MAPA_EMBED}
                    title="Localização da Comunidade Cristã Jesus é a Vitória"
                    className="absolute inset-0 h-full w-full"
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    allowFullScreen
                  />
                </div>
                <div className="mt-5 flex flex-col gap-2 text-[10px] uppercase tracking-[0.15em] text-muted-foreground sm:flex-row sm:justify-between">
                  <span>Manaus, Amazonas</span>
                  <Link
                    href={MAPS_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-bronze transition-colors hover:text-ink"
                  >
                    Ver no Google Maps ↗
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-sand py-24 text-ink md:py-32">
        <div className="shell">
          <div className="grid gap-8 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-5">
              <p className="flex items-center gap-3.5 text-[10px] font-medium uppercase tracking-[0.22em] text-bronze">
                <span className="h-px w-6 bg-bronze/65" aria-hidden="true" />
                Primeira visita?
              </p>
              <h2 className="mt-5 max-w-[11ch] font-display text-[clamp(2.6rem,4.8vw,4.4rem)] font-normal leading-[0.98] tracking-[-0.038em] text-ink">
                Você é bem-vindo.
              </h2>
            </div>

            <div className="lg:col-span-7">
              <p className="max-w-[55ch] font-display text-[clamp(1.5rem,2.3vw,2rem)] font-normal leading-[1.4] tracking-[-0.02em] text-ink/85">
                Nossa igreja é um lugar onde todos são recebidos com amor e
                carinho. Não importa de onde você vem ou qual sua história, aqui
                você encontrará uma família que o acolherá de braços abertos.
              </p>
              <p className="mt-6 max-w-[52ch] text-[15.5px] leading-[1.75] text-ink/70">
                Não se preocupe com a forma como você chega. Venha e sinta o amor
                de Jesus Cristo através da nossa comunidade.
              </p>

              <Link
                href="/agenda"
                className="hover-arrow mt-7 inline-flex items-center gap-2 border-b border-ink/25 pb-1 text-[11px] font-medium uppercase tracking-[0.12em] text-ink transition-colors hover:border-ink"
              >
                Ver nossos encontros
                <span aria-hidden="true" className="hover-arrow-target">
                  ↗
                </span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
