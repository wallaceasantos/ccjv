"use client";

import { useState, useEffect, useCallback } from "react";
import { useRouter } from "next/navigation";
import * as Dialog from "@radix-ui/react-dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Trash2,
  Search,
  Calendar,
  Mail,
  Phone,
  Loader2,
  Send,
  CheckCheck,
  Download,
  X,
} from "lucide-react";
import { toast } from "sonner";
import {
  pedidosService,
  Pedido,
  PedidoStatus,
  PedidoContadores,
} from "@/services/pedidos.service";
import { reportService } from "@/services/report.service";
import { cn } from "@/lib/utils";
import { celulaCsv } from "@/lib/validacao";

function dataFormatada(iso: string) {
  if (!iso) return "—";
  const d = new Date(iso);
  return Number.isNaN(d.getTime()) ? "—" : d.toLocaleDateString("pt-BR");
}

const STATUS_LABEL: Record<PedidoStatus, string> = {
  pending: "Pendente",
  em_oracao: "Em oração",
  answered: "Respondida",
  archived: "Arquivada",
};

const STATUS_DOT: Record<PedidoStatus, string> = {
  pending: "bg-brass",
  em_oracao: "bg-river",
  answered: "bg-emerald-600",
  archived: "bg-ink/30",
};

const POR_PAGINA = 8;

export default function AdminPedidos() {
  const [requests, setRequests] = useState<Pedido[]>([]);
  const [contadores, setContadores] = useState<PedidoContadores>({
    total: 0,
    naoLidas: 0,
    respondidas: 0,
    agradecimentos: 0,
    testemunhos: 0,
  });
  const [totalPaginas, setTotalPaginas] = useState(1);
  const [isLoading, setIsLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [filtroLido, setFiltroLido] = useState<
    "todas" | "nao_lidas" | "lidas"
  >("todas");
  const [pagina, setPagina] = useState(1);
  const [pedidoSelecionado, setPedidoSelecionado] = useState<Pedido | null>(
    null,
  );
  const [isSending, setIsSending] = useState(false);
  const [isSendingTelegram, setIsSendingTelegram] = useState(false);
  const router = useRouter();

  const fetchPedidos = useCallback(
    async (
      paginaAtual: number,
      busca: string,
      filtro: "todas" | "nao_lidas" | "lidas",
    ) => {
      setIsLoading(true);
      try {
        const data = await pedidosService.listar({
          pagina: paginaAtual,
          porPagina: POR_PAGINA,
          busca,
          lido: filtro,
        });
        setRequests(data.itens);
        setContadores(data.contadores);
        setTotalPaginas(data.totalPaginas);
      } catch (error) {
        console.error("Erro ao buscar pedidos:", error);
        if (
          error instanceof Error &&
          error.message.toLowerCase().includes("não autorizado")
        ) {
          router.push("/login");
          toast.error("Sessão expirada. Faça login novamente.");
        } else {
          toast.error("Erro ao carregar pedidos.");
        }
      } finally {
        setIsLoading(false);
      }
    },
    [router],
  );

  useEffect(() => {
    const atraso = searchTerm ? 300 : 0;
    const timer = setTimeout(() => {
      fetchPedidos(pagina, searchTerm, filtroLido);
    }, atraso);

    return () => clearTimeout(timer);
  }, [pagina, searchTerm, filtroLido, fetchPedidos]);

  const handleSendReport = async () => {
    if (
      !confirm(
        "Deseja enviar um relatório com todos os pedidos por e-mail?",
      )
    )
      return;

    setIsSending(true);
    try {
      const result = await reportService.sendEmailReport();

      if (result.sucesso) {
        toast.success("Relatório enviado por e-mail com sucesso!");
      } else {
        toast.error(
          result.erro ||
            "Erro ao enviar. Abra o console (F12) para ver os detalhes.",
        );
      }
    } catch (error) {
      if (error instanceof Error) {
        toast.error(error.message);
      } else {
        toast.error("Erro de conexão ao tentar enviar relatório.");
      }
    } finally {
      setIsSending(false);
    }
  };

  const handleSendTelegram = async () => {
    if (
      !confirm(
        "Deseja enviar um relatório com todos os pedidos para o Telegram?",
      )
    )
      return;

    setIsSendingTelegram(true);
    try {
      const result = await reportService.sendTelegramReport();

      if (result.sucesso) {
        toast.success("Relatório enviado para o Telegram com sucesso!");
      } else {
        toast.error(result.erro || "Erro ao enviar para o Telegram.");
      }
    } catch (error) {
      if (error instanceof Error) {
        toast.error(error.message);
      } else {
        toast.error("Erro de conexão ao tentar enviar para o Telegram.");
      }
    } finally {
      setIsSendingTelegram(false);
    }
  };

  const recarregar = useCallback(
    () => fetchPedidos(pagina, searchTerm, filtroLido),
    [fetchPedidos, pagina, searchTerm, filtroLido],
  );

  const handleDelete = async (id: number) => {
    if (!confirm("Tem certeza que deseja excluir este pedido?")) return;

    try {
      await pedidosService.delete(id);
      await recarregar();
      toast.success("Pedido removido com sucesso.");
    } catch (error) {
      toast.error(
        error instanceof Error ? error.message : "Erro ao remover o pedido.",
      );
    }
  };

  const handleMarcarLido = async (id: number, lido: boolean) => {
    try {
      await pedidosService.marcarLido(id, lido);
      setPedidoSelecionado((prev) =>
        prev && prev.id === id ? { ...prev, lido } : prev,
      );
      await recarregar();
    } catch (error) {
      toast.error(
        error instanceof Error
          ? error.message
          : "Erro ao atualizar leitura.",
      );
    }
  };

  const handleMarcarStatus = async (id: number, status: PedidoStatus) => {
    try {
      await pedidosService.marcarStatus(id, status);
      setPedidoSelecionado((prev) =>
        prev && prev.id === id ? { ...prev, status } : prev,
      );
      await recarregar();
      toast.success("Status atualizado.");
    } catch (error) {
      toast.error(
        error instanceof Error ? error.message : "Erro ao atualizar status.",
      );
    }
  };

  const handleMarcarTodasLidas = async () => {
    try {
      await pedidosService.marcarTodasLidas();
      await recarregar();
      toast.success("Todos os pedidos foram marcados como lidos.");
    } catch (error) {
      toast.error(
        error instanceof Error
          ? error.message
          : "Erro ao marcar todas como lidas.",
      );
    }
  };

  const abrirPedido = (req: Pedido) => {
    setPedidoSelecionado(req);
    if (!req.lido) handleMarcarLido(req.id, true);
  };

  const handleExportarCsv = async () => {
    try {
      const todos = await pedidosService.getAll();
      const cabecalho = [
        "ID",
        "Nome",
        "Email",
        "Telefone",
        "Categoria",
        "Tema",
        "Status",
        "Lido",
        "Data",
        "Oração",
      ];
      const linhas = todos.map((r) => [
        r.id,
        r.nome,
        r.email || "",
        r.telefone || "",
        r.categoria,
        r.tema,
        STATUS_LABEL[r.status] ?? r.status,
        r.lido ? "Sim" : "Não",
        dataFormatada(r.data),
        r.oracao,
      ]);
      const csv = [cabecalho, ...linhas]
        .map((linha) => linha.map((cel) => celulaCsv(cel)).join(";"))
        .join("\n");
      const blob = new Blob(["\ufeff" + csv], {
        type: "text/csv;charset=utf-8;",
      });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `pedidos-oracao-${new Date().toISOString().slice(0, 10)}.csv`;
      a.click();
      URL.revokeObjectURL(url);
      toast.success("CSV exportado.");
    } catch (error) {
      toast.error(
        error instanceof Error ? error.message : "Erro ao exportar CSV.",
      );
    }
  };

  const { total, naoLidas, respondidas, agradecimentos, testemunhos } =
    contadores;
  const paginaAtual = Math.min(pagina, totalPaginas);
  const paginados = requests;
  const temFiltro = Boolean(searchTerm || filtroLido !== "todas");

  return (
    <div>
      <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-bronze">
            Painel — Cuidado
          </p>
          <h1 className="mt-4 max-w-[12ch] font-display text-[clamp(2.5rem,4vw,3.6rem)] font-normal leading-[0.98] tracking-[-0.04em] text-ink">
            Pedidos de oração.
          </h1>
          <p className="mt-4 max-w-[48ch] text-sm leading-relaxed text-muted-foreground">
            Gerencie os pedidos, agradecimentos e testemunhos recebidos.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={handleSendReport}
            disabled={isSending}
            className="h-10 gap-2 text-[10px] uppercase tracking-[0.12em]"
          >
            <Mail className="h-4 w-4" aria-hidden="true" />
            {isSending ? "Enviando..." : "Relatório por e-mail"}
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={handleSendTelegram}
            disabled={isSendingTelegram}
            className="h-10 gap-2 text-[10px] uppercase tracking-[0.12em]"
          >
            <Send className="h-4 w-4" aria-hidden="true" />
            {isSendingTelegram ? "Enviando..." : "Relatório no Telegram"}
          </Button>
        </div>
      </div>

      <div className="mt-10 grid grid-cols-2 gap-px border border-ink/10 bg-ink/10 md:grid-cols-4">
        <div className="bg-ivory p-5 md:p-6">
          <p className="font-display text-4xl font-normal text-ink">{total}</p>
          <p className="mt-2 text-[10px] uppercase tracking-[0.15em] text-bronze">
            Total de pedidos
          </p>
        </div>
        <div className="bg-ivory p-5 md:p-6">
          <p className="font-display text-4xl font-normal text-brass">
            {naoLidas}
          </p>
          <p className="mt-2 text-[10px] uppercase tracking-[0.15em] text-bronze">
            Não lidos
          </p>
        </div>
        <div className="bg-ivory p-5 md:p-6">
          <p className="font-display text-4xl font-normal text-emerald-700">
            {respondidas}
          </p>
          <p className="mt-2 text-[10px] uppercase tracking-[0.15em] text-bronze">
            Respondidos
          </p>
        </div>
        <div className="bg-ivory p-5 md:p-6">
          <p className="font-display text-4xl font-normal text-river">
            {agradecimentos + testemunhos}
          </p>
          <p className="mt-2 text-[10px] uppercase tracking-[0.15em] text-bronze">
            Agradec. / Testemunhos
          </p>
        </div>
      </div>

      <div className="mt-10 flex flex-col gap-5 border-b border-ink/10 pb-5 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
          {(
            [
              { valor: "todas", label: "Todas" },
              { valor: "nao_lidas", label: `Não lidas (${naoLidas})` },
              { valor: "lidas", label: "Lidas" },
            ] as const
          ).map((t) => {
            const ativo = filtroLido === t.valor;
            return (
              <button
                key={t.valor}
                type="button"
                aria-pressed={ativo}
                onClick={() => {
                  setFiltroLido(t.valor);
                  setPagina(1);
                }}
                className={cn(
                  "border-b-2 pb-1 text-[10px] font-medium uppercase tracking-[0.14em] transition-colors",
                  ativo
                    ? "border-ink text-ink"
                    : "border-transparent text-ink/45 hover:text-ink",
                )}
              >
                {t.label}
              </button>
            );
          })}
        </div>

        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <div className="relative w-full sm:w-64">
            <Search
              className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink/35"
              aria-hidden="true"
            />
            <Input
              aria-label="Buscar pedidos de oração"
              placeholder="Buscar por nome, tema..."
              className="h-11 pl-9"
              value={searchTerm}
              onChange={(e) => {
                setSearchTerm(e.target.value);
                setPagina(1);
              }}
            />
          </div>

          <Button
            variant="outline"
            size="sm"
            onClick={handleMarcarTodasLidas}
            disabled={naoLidas === 0}
            className="h-10 gap-2 text-[10px] uppercase tracking-[0.1em]"
          >
            <CheckCheck className="h-4 w-4" aria-hidden="true" />
            Marcar lidas
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={handleExportarCsv}
            className="h-10 gap-2 text-[10px] uppercase tracking-[0.1em]"
          >
            <Download className="h-4 w-4" aria-hidden="true" />
            Exportar CSV
          </Button>
        </div>
      </div>

      <div>
        {isLoading ? (
          <div className="flex flex-col items-center justify-center py-20 text-muted-foreground">
            <Loader2 className="mb-3 h-8 w-8 animate-spin text-bronze" />
            <p>Carregando pedidos de oração...</p>
          </div>
        ) : paginados.length > 0 ? (
          paginados.map((req) => (
            <article
              key={req.id}
              className="border-b border-ink/10 py-6"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
                    {!req.lido && (
                      <span className="inline-flex items-center gap-1.5 text-[10px] font-medium uppercase tracking-[0.14em] text-bronze">
                        <span
                          className="h-1.5 w-1.5 rounded-full bg-live"
                          aria-hidden="true"
                        />
                        Nova
                      </span>
                    )}
                    <button
                      type="button"
                      onClick={() => abrirPedido(req)}
                      className="text-left font-display text-2xl font-normal leading-tight tracking-[-0.025em] text-ink transition-colors hover:text-river"
                    >
                      {req.nome}
                    </button>
                    <span className="text-[10px] uppercase tracking-[0.14em] text-bronze">
                      {req.categoria}
                    </span>
                    <span className="text-[10px] uppercase tracking-[0.13em] text-muted-foreground">
                      {req.tema}
                    </span>
                    <span className="inline-flex items-center gap-1.5 text-[10px] uppercase tracking-[0.13em] text-muted-foreground">
                      <span
                        className={cn(
                          "h-1.5 w-1.5 rounded-full",
                          STATUS_DOT[req.status] ?? STATUS_DOT.pending,
                        )}
                        aria-hidden="true"
                      />
                      {STATUS_LABEL[req.status] ?? req.status}
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={() => abrirPedido(req)}
                    className="mt-3 block w-full text-left"
                  >
                    <span className="line-clamp-2 max-w-[74ch] font-display text-[15px] font-normal italic leading-relaxed text-ink/65">
                      “{req.oracao}”
                    </span>
                  </button>

                  <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-1 text-[10px] uppercase tracking-[0.12em] text-muted-foreground">
                    <span className="inline-flex items-center gap-1.5">
                      <Calendar className="h-3.5 w-3.5 text-bronze" aria-hidden="true" />
                      {dataFormatada(req.data)}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <Mail className="h-3.5 w-3.5 text-bronze" aria-hidden="true" />
                      {req.email || "Sem e-mail"}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <Phone className="h-3.5 w-3.5 text-bronze" aria-hidden="true" />
                      {req.telefone || "Sem telefone"}
                    </span>
                  </div>
                </div>

                <div className="flex shrink-0 gap-1">
                  <Button
                    variant="ghost"
                    size="icon"
                    className="text-muted-foreground hover:text-destructive"
                    onClick={() => handleDelete(req.id)}
                    title="Remover pedido"
                    aria-label={`Remover pedido de ${req.nome}`}
                  >
                    <Trash2 className="h-4 w-4" aria-hidden="true" />
                  </Button>
                </div>
              </div>
            </article>
          ))
        ) : (
          <div className="py-16">
            <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-bronze">
              {temFiltro ? "Sem resultados" : "Caixa de entrada"}
            </p>
            <h2 className="mt-4 max-w-[15ch] font-display text-3xl font-normal leading-[1] tracking-[-0.035em] text-ink">
              {temFiltro
                ? "Nenhum pedido encontrado."
                : "Ainda não há pedidos."}
            </h2>
            <p className="mt-4 max-w-[46ch] text-sm leading-relaxed text-muted-foreground">
              {temFiltro
                ? "Tente ajustar os termos da busca ou limpe o filtro."
                : "Quando alguém enviar um pedido pelo site, ele aparecerá aqui."}
            </p>
          </div>
        )}
      </div>

      {totalPaginas > 1 && (
        <div className="mt-8 flex items-center justify-center gap-3">
          <Button
            variant="outline"
            size="sm"
            disabled={paginaAtual === 1}
            onClick={() => setPagina(paginaAtual - 1)}
          >
            Anterior
          </Button>
          <span className="text-[10px] uppercase tracking-[0.14em] text-muted-foreground">
            Página {paginaAtual} de {totalPaginas}
          </span>
          <Button
            variant="outline"
            size="sm"
            disabled={paginaAtual === totalPaginas}
            onClick={() => setPagina(paginaAtual + 1)}
          >
            Próxima
          </Button>
        </div>
      )}

      <Dialog.Root
        open={pedidoSelecionado !== null}
        onOpenChange={(aberto) => {
          if (!aberto) setPedidoSelecionado(null);
        }}
      >
        <Dialog.Portal>
          <Dialog.Overlay className="fixed inset-0 z-50 bg-ink/70 backdrop-blur-sm" />
          <Dialog.Content className="fixed left-1/2 top-1/2 z-50 max-h-[88vh] w-[calc(100%-2rem)] max-w-2xl -translate-x-1/2 -translate-y-1/2 overflow-auto rounded-2xl bg-ivory p-6 text-ink shadow-2xl focus:outline-none md:p-8">
            {pedidoSelecionado && (
              <>
                <div className="flex items-start justify-between gap-4 border-b border-ink/10 pb-5">
                  <div>
                    <p className="text-[10px] font-medium uppercase tracking-[0.18em] text-bronze">
                      Pedido de oração
                    </p>
                    <Dialog.Title className="mt-2 font-display text-2xl font-normal leading-tight tracking-[-0.025em] text-ink">
                      {pedidoSelecionado.nome}
                    </Dialog.Title>
                    <Dialog.Description className="sr-only">
                      Detalhes do pedido de oração de {pedidoSelecionado.nome}.
                    </Dialog.Description>
                    <div className="mt-3 flex flex-wrap gap-x-3 gap-y-1 text-[10px] uppercase tracking-[0.13em] text-muted-foreground">
                      <span>{pedidoSelecionado.categoria}</span>
                      <span>{pedidoSelecionado.tema}</span>
                    </div>
                  </div>
                  <Dialog.Close asChild>
                    <Button
                      variant="ghost"
                      size="icon"
                      aria-label="Fechar pedido"
                    >
                      <X className="h-5 w-5" aria-hidden="true" />
                    </Button>
                  </Dialog.Close>
                </div>

                <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-[10px] uppercase tracking-[0.12em] text-muted-foreground">
                  <span className="inline-flex items-center gap-1.5">
                    <Calendar className="h-4 w-4 text-bronze" aria-hidden="true" />
                    {dataFormatada(pedidoSelecionado.data)}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Mail className="h-4 w-4 text-bronze" aria-hidden="true" />
                    {pedidoSelecionado.email || "Sem e-mail"}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Phone className="h-4 w-4 text-bronze" aria-hidden="true" />
                    {pedidoSelecionado.telefone || "Sem telefone"}
                  </span>
                </div>

                <div className="mt-6 flex flex-wrap items-center gap-3">
                  <label
                    htmlFor="pedido-status"
                    className="text-[10px] font-medium uppercase tracking-[0.16em] text-bronze"
                  >
                    Status
                  </label>
                  <Select
                    value={pedidoSelecionado.status}
                    onValueChange={(v) =>
                      handleMarcarStatus(
                        pedidoSelecionado.id,
                        v as PedidoStatus,
                      )
                    }
                  >
                    <SelectTrigger id="pedido-status" className="h-9 w-[170px]">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="pending">Pendente</SelectItem>
                      <SelectItem value="em_oracao">Em oração</SelectItem>
                      <SelectItem value="answered">Respondida</SelectItem>
                      <SelectItem value="archived">Arquivada</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="mt-5 rounded-xl border border-ink/10 bg-card p-5">
                  <p className="whitespace-pre-wrap text-[15.5px] leading-[1.75] text-ink/80">
                    {pedidoSelecionado.oracao}
                  </p>
                </div>
              </>
            )}
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>
    </div>
  );
}
