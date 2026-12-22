"use client";

import { useState } from "react";
import { QRCodeSVG } from "qrcode.react";
import { Check, Copy } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const CHAVE_PIX_CNPJ = "07.225.856/0001-04";
const CHAVE_PIX_SEM_FORMATACAO = "07225856000104";

const DADOS_BANCARIOS = [
  { label: "Beneficiário", value: "Comunidade Cristã Jesus é a Vitória" },
  { label: "CNPJ", value: CHAVE_PIX_CNPJ, copyValue: CHAVE_PIX_SEM_FORMATACAO },
  { label: "Banco", value: "Banco Bradesco S.A." },
];

export default function DonationPanel() {
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const copiar = async (valor: string, label: string, key: string) => {
    try {
      await navigator.clipboard.writeText(valor);
      setCopiedKey(key);
      toast.success(`${label} copiado para a área de transferência!`);
      setTimeout(() => {
        setCopiedKey((atual) => (atual === key ? null : atual));
      }, 2000);
    } catch {
      toast.error("Não foi possível copiar. Selecione o texto manualmente.");
    }
  };

  return (
    <div className="rounded-2xl border border-ink/10 bg-card p-6 text-ink md:p-10">
      <Tabs defaultValue="pix" className="w-full">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="pix">PIX</TabsTrigger>
          <TabsTrigger value="transferencia">Transferência</TabsTrigger>
        </TabsList>

        <TabsContent value="pix" className="mt-8">
          <div className="grid gap-8 sm:grid-cols-[auto_1fr] sm:items-center">
            <div className="w-fit rounded-2xl border border-ink/10 bg-white p-4">
              <QRCodeSVG
                value={CHAVE_PIX_SEM_FORMATACAO}
                size={200}
                level="M"
                includeMargin={false}
                className="h-auto w-[190px]"
              />
            </div>

            <div>
              <p className="text-[10px] font-medium uppercase tracking-[0.18em] text-bronze">
                Chave PIX (CNPJ)
              </p>
              <p className="mt-2 whitespace-nowrap font-display text-[clamp(1.25rem,2vw,2rem)] font-normal leading-none tracking-[-0.02em] text-ink">
                {CHAVE_PIX_CNPJ}
              </p>

              <Button
                type="button"
                variant="brass"
                size="sm"
                className="mt-5 h-10 gap-2 rounded-full px-4 text-[10px] uppercase tracking-[0.14em]"
                onClick={() =>
                  copiar(CHAVE_PIX_SEM_FORMATACAO, "Chave PIX", "pix")
                }
              >
                {copiedKey === "pix" ? (
                  <>
                    <Check className="h-4 w-4" aria-hidden="true" />
                    Copiado
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4" aria-hidden="true" />
                    Copiar chave
                  </>
                )}
              </Button>

              <p className="mt-5 max-w-[38ch] text-sm leading-relaxed text-muted-foreground">
                Escaneie o QR Code ou copie a chave. Valide a chave cadastrada no
                seu banco antes de confirmar a contribuição.
              </p>
            </div>
          </div>

          <p className="mt-8 border-t border-ink/10 pt-5 text-[10px] uppercase tracking-[0.14em] text-muted-foreground">
            A chave PIX está registrada em nome da Comunidade Cristã Jesus é a
            Vitória.
          </p>
        </TabsContent>

        <TabsContent value="transferencia" className="mt-8">
          <p className="max-w-[48ch] text-sm leading-relaxed text-muted-foreground">
            Prefere transferir? Use os dados abaixo. Para concluir, solicite
            agência e conta à tesouraria da igreja.
          </p>

          <dl className="mt-7 border-t border-ink/10">
            {DADOS_BANCARIOS.map((item) => (
              <div
                key={item.label}
                className="flex items-center justify-between gap-4 border-b border-ink/10 py-4"
              >
                <div>
                  <dt className="text-[10px] uppercase tracking-[0.17em] text-bronze">
                    {item.label}
                  </dt>
                  <dd className="mt-1 font-display text-lg font-normal leading-tight text-ink">
                    {item.value}
                  </dd>
                </div>
                {item.copyValue && (
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    aria-label={`Copiar ${item.label}`}
                    title={`Copiar ${item.label}`}
                    className="h-9 w-9 shrink-0"
                    onClick={() =>
                      copiar(item.copyValue!, item.label, item.label)
                    }
                  >
                    {copiedKey === item.label ? (
                      <Check className="h-4 w-4" aria-hidden="true" />
                    ) : (
                      <Copy className="h-4 w-4" aria-hidden="true" />
                    )}
                  </Button>
                )}
              </div>
            ))}
          </dl>

          <div className="mt-4 rounded-xl border border-bronze/25 bg-bronze/5 p-4 text-sm leading-relaxed text-ink/70">
            <p>
              Agência e conta são informadas pela tesouraria da igreja para
              garantir que a contribuição chegue ao destino correto.
            </p>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
