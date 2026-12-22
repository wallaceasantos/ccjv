import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "next/link";
import PageIntro from "@/components/layout/PageIntro";

export const metadata: Metadata = {
  title: "Política de Privacidade",
  description:
    "Como a Comunidade Cristã Jesus é a Vitória coleta, usa, armazena e protege seus dados pessoais em conformidade com a LGPD.",
  alternates: { canonical: "/politica-privacidade" },
};

const SECOES = [
  { id: "introducao", titulo: "1. Introdução" },
  { id: "dados-coletados", titulo: "2. Dados que coletamos" },
  { id: "finalidades", titulo: "3. Para que usamos seus dados" },
  { id: "cookies", titulo: "4. Política de cookies" },
  { id: "compartilhamento", titulo: "5. Compartilhamento de dados" },
  { id: "seguranca", titulo: "6. Segurança dos dados" },
  { id: "direitos", titulo: "7. Seus direitos (LGPD)" },
  { id: "retencao", titulo: "8. Por quanto tempo guardamos" },
  { id: "criancas", titulo: "9. Proteção de crianças" },
  { id: "alteracoes", titulo: "10. Alterações nesta política" },
  { id: "contato", titulo: "11. Fale conosco" },
];

function Secao({
  id,
  titulo,
  children,
}: {
  id: string;
  titulo: string;
  children: ReactNode;
}) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className="scroll-mt-28 border-t border-ink/10 py-10 first:border-t-0 first:pt-0"
    >
      <h2
        id={`${id}-title`}
        className="font-display text-[clamp(1.8rem,2.6vw,2.4rem)] font-normal leading-[1.05] tracking-[-0.03em] text-ink"
      >
        {titulo}
      </h2>
      <div className="mt-4 space-y-4 text-[15.5px] leading-[1.8] text-ink/75">
        {children}
      </div>
    </section>
  );
}

function Lista({ children }: { children: ReactNode }) {
  return (
    <ul className="list-disc space-y-2 pl-5 marker:text-bronze">{children}</ul>
  );
}

const linkClass =
  "text-river underline decoration-river/30 underline-offset-4 transition-colors hover:text-ink";

export default function PoliticaPrivacidade() {
  return (
    <>
      <PageIntro
        tone="ivory"
        eyebrow="Institucional — Privacidade"
        title={
          <>
            Política de <em>Privacidade.</em>
          </>
        }
        description="Como a Comunidade Cristã Jesus é a Vitória coleta, usa, armazena e protege seus dados pessoais, em conformidade com a LGPD."
        aside={
          <div className="border-l-2 border-bronze/60 pl-6">
            <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-bronze">
              Última atualização
            </p>
            <p className="mt-2 font-display text-2xl font-normal tracking-[-0.02em] text-ink">
              Dezembro de 2026
            </p>
            <p className="mt-6 max-w-[34ch] text-sm leading-relaxed text-muted-foreground">
              Dúvidas sobre dados pessoais? Consulte os canais de atendimento na{" "}
              <Link href="/contato" className={linkClass}>
                página de contato
              </Link>
              .
            </p>
          </div>
        }
      />

      <section className="bg-ivory pb-24 pt-8 text-ink md:pb-32 md:pt-12">
        <div className="shell">
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
            <aside className="lg:col-span-3">
              <div className="lg:sticky lg:top-28">
                <details className="rounded-2xl border border-ink/10 bg-card p-5 lg:hidden">
                  <summary className="cursor-pointer text-[10px] font-medium uppercase tracking-[0.2em] text-bronze">
                    Nesta página
                  </summary>
                  <nav
                    aria-label="Seções da política"
                    className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2"
                  >
                    {SECOES.map((secao) => (
                      <a
                        key={secao.id}
                        href={`#${secao.id}`}
                        className="text-[10px] uppercase leading-relaxed tracking-[0.1em] text-ink/60 transition-colors hover:text-ink"
                      >
                        {secao.titulo}
                      </a>
                    ))}
                  </nav>
                </details>

                <div className="hidden lg:block">
                  <p className="flex items-center gap-3.5 text-[10px] font-medium uppercase tracking-[0.2em] text-bronze">
                    <span className="h-px w-6 bg-bronze/65" aria-hidden="true" />
                    Nesta página
                  </p>
                  <nav
                    aria-label="Seções da política"
                    className="mt-5 space-y-3"
                  >
                    {SECOES.map((secao) => (
                      <a
                        key={secao.id}
                        href={`#${secao.id}`}
                        className="block text-[10px] uppercase leading-relaxed tracking-[0.1em] text-ink/55 transition-colors hover:text-ink"
                      >
                        {secao.titulo}
                      </a>
                    ))}
                  </nav>
                </div>
              </div>
            </aside>

            <div className="lg:col-span-9">
              <Secao id="introducao" titulo="1. Introdução">
                <p>
                  A <strong>Comunidade Cristã Jesus é a Vitória</strong>, inscrita
                  no CNPJ sob nº <strong>07.225.856/0001-04</strong>, com sede na
                  Avenida Tarumã, 1670, Praça 14 de Janeiro, Manaus - AM, doravante
                  denominada &ldquo;Igreja&rdquo;, respeita sua privacidade e se
                  compromete a proteger seus dados pessoais em conformidade com a{" "}
                  <strong>
                    Lei Geral de Proteção de Dados (LGPD) - Lei nº 13.709/2018
                  </strong>
                  .
                </p>
                <p>
                  Esta Política de Privacidade descreve como coletamos, usamos,
                  armazenamos e protegemos suas informações pessoais quando você
                  utiliza nosso site e serviços.
                </p>
              </Secao>

              <Secao id="dados-coletados" titulo="2. Dados que coletamos">
                <div>
                  <h3 className="font-display text-xl font-normal tracking-[-0.02em] text-ink">
                    2.1. Dados fornecidos por você
                  </h3>
                  <Lista>
                    <li>Nome completo</li>
                    <li>Endereço de e-mail</li>
                    <li>Número de telefone</li>
                    <li>Pedidos de oração e mensagens</li>
                    <li>Dados de navegação (quando fornecidos voluntariamente)</li>
                  </Lista>
                </div>
                <div>
                  <h3 className="font-display text-xl font-normal tracking-[-0.02em] text-ink">
                    2.2. Dados coletados automaticamente
                  </h3>
                  <Lista>
                    <li>Endereço IP</li>
                    <li>Tipo de dispositivo e navegador</li>
                    <li>Páginas visitadas e tempo de permanência</li>
                    <li>Dados de localização aproximada</li>
                    <li>Cookies e tecnologias similares</li>
                  </Lista>
                </div>
              </Secao>

              <Secao id="finalidades" titulo="3. Para que usamos seus dados">
                <Lista>
                  <li>Responder a pedidos de oração e mensagens</li>
                  <li>Enviar comunicações sobre cultos e eventos da igreja</li>
                  <li>Melhorar a experiência de navegação no site</li>
                  <li>Analisar o uso do site para melhorias (Google Analytics)</li>
                  <li>Cumprir obrigações legais e regulatórias</li>
                  <li>
                    Proteger os direitos e interesses da igreja e dos membros
                  </li>
                </Lista>
              </Secao>

              <Secao id="cookies" titulo="4. Política de cookies">
                <p>
                  Utilizamos cookies para melhorar sua experiência de navegação.
                  Você pode gerenciar suas preferências de cookies a qualquer
                  momento.
                </p>
                <div>
                  <h3 className="font-display text-xl font-normal tracking-[-0.02em] text-ink">
                    Tipos de cookies que usamos
                  </h3>
                  <Lista>
                    <li>
                      <strong>Essenciais:</strong> necessários para o funcionamento
                      do site.
                    </li>
                    <li>
                      <strong>Analíticos:</strong> Google Analytics para entender
                      como você usa o site.
                    </li>
                    <li>
                      <strong>Funcionais:</strong> lembram suas preferências.
                    </li>
                  </Lista>
                </div>
                <p>
                  <strong>Como gerenciar:</strong> você pode aceitar, recusar ou
                  configurar suas preferências de cookies através do banner de
                  cookies que aparece ao acessar o site.
                </p>
              </Secao>

              <Secao id="compartilhamento" titulo="5. Compartilhamento de dados">
                <p>
                  <strong>Não vendemos, alugamos ou compartilhamos</strong> seus
                  dados pessoais com terceiros para fins comerciais.
                </p>
                <p>Podemos compartilhar dados apenas com:</p>
                <Lista>
                  <li>
                    Prestadores de serviços essenciais (hospedagem, e-mail
                    marketing)
                  </li>
                  <li>Autoridades competentes, quando exigido por lei</li>
                  <li>
                    Parceiros da igreja, apenas com seu consentimento prévio
                  </li>
                </Lista>
              </Secao>

              <Secao id="seguranca" titulo="6. Segurança dos dados">
                <p>
                  Implementamos medidas de segurança técnicas e organizacionais
                  para proteger seus dados pessoais contra acesso não autorizado,
                  perda, alteração ou divulgação. Utilizamos criptografia,
                  firewalls e outras tecnologias de segurança.
                </p>
              </Secao>

              <Secao id="direitos" titulo="7. Seus direitos (LGPD)">
                <p>
                  De acordo com a LGPD, você tem os seguintes direitos:
                </p>
                <Lista>
                  <li>
                    <strong>Confirmação:</strong> saber se seus dados estão sendo
                    tratados.
                  </li>
                  <li>
                    <strong>Acesso:</strong> solicitar cópia dos seus dados.
                  </li>
                  <li>
                    <strong>Correção:</strong> retificar dados incompletos ou
                    desatualizados.
                  </li>
                  <li>
                    <strong>Exclusão:</strong> solicitar eliminação de dados
                    desnecessários.
                  </li>
                  <li>
                    <strong>Portabilidade:</strong> transferir seus dados para
                    outro fornecedor.
                  </li>
                  <li>
                    <strong>Revogação:</strong> retirar consentimento a qualquer
                    momento.
                  </li>
                </Lista>
                <p>
                  Para exercer seus direitos, utilize os canais de atendimento
                  disponíveis na{" "}
                  <Link href="/contato" className={linkClass}>
                    página de contato
                  </Link>
                  .
                </p>
              </Secao>

              <Secao id="retencao" titulo="8. Por quanto tempo guardamos">
                <p>
                  Mantemos seus dados apenas pelo tempo necessário para cumprir as
                  finalidades descritas nesta política, ou conforme exigido por
                  lei. Após esse período, os dados são eliminados ou anonimizados
                  de forma segura.
                </p>
              </Secao>

              <Secao id="criancas" titulo="9. Proteção de crianças">
                <p>
                  Nosso site não é direcionado a menores de 18 anos. Não coletamos
                  intencionalmente dados pessoais de crianças. Se tomarmos
                  conhecimento de que coletamos dados de uma criança sem
                  consentimento parental, excluiremos essas informações
                  imediatamente.
                </p>
              </Secao>

              <Secao id="alteracoes" titulo="10. Alterações nesta política">
                <p>
                  Podemos atualizar esta Política de Privacidade periodicamente. A
                  versão mais recente estará sempre disponível nesta página, com a
                  data de atualização no topo.
                </p>
              </Secao>

              <Secao id="contato" titulo="11. Fale conosco">
                <p>
                  Se você tiver dúvidas sobre esta Política de Privacidade ou sobre
                  como tratamos seus dados, entre em contato conosco:
                </p>
                <div className="space-y-2">
                  <p>
                    <strong>Endereço:</strong> Avenida Tarumã, 1670, Praça 14 de
                    Janeiro, Manaus - AM
                  </p>
                  <p>
                    <strong>Atendimento:</strong>{" "}
                    <Link href="/contato" className={linkClass}>
                      página de contato
                    </Link>
                  </p>
                </div>
              </Secao>

              <p className="mt-8 border-t border-ink/10 pt-6 text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
                <a
                  href="#page-title"
                  className="transition-colors hover:text-ink"
                >
                  Voltar ao topo ↑
                </a>
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
