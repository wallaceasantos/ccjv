"use client";

import dynamic from "next/dynamic";

/**
 * Carrega o formulário (react-hook-form + zod + Radix Select) em chunk separado,
 * só no cliente. A página em si continua sendo Server Component.
 */
const PedidoForm = dynamic(() => import("./pedido-form"), {
  ssr: false,
  loading: () => (
    <div
      className="flex min-h-[560px] items-center justify-center rounded-2xl border border-ink/10 bg-card p-8 text-sm text-muted-foreground"
      role="status"
    >
      Carregando formulário...
    </div>
  ),
});

export default function PedidoFormLazy() {
  return <PedidoForm />;
}
