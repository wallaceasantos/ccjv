"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Plus,
  Pencil,
  Trash2,
  X,
  Loader2,
  Upload,
  FileText,
  Image as ImageIcon,
} from "lucide-react";
import { toast } from "sonner";
import {
  publicacoesService,
  Publicacao,
  PublicacaoTipo,
  PublicacaoStatus,
  AnexoPublicacao,
} from "@/services/publicacoes.service";
import { anexosService } from "@/services/anexos.service";
import {
  ANEXO_ACCEPT,
  ANEXO_IMAGEM_MAX_BYTES,
  ANEXO_MAX_POR_PUBLICACAO,
  ANEXO_PDF_MAX_BYTES,
  formatarTamanho,
} from "@/lib/anexos";

interface FormState {
  titulo: string;
  tipo: PublicacaoTipo;
  categoria: string;
  autor: string;
  resumo: string;
  conteudo: string;
  imagem_capa: string;
  video_url: string;
  destaque: boolean;
  status: PublicacaoStatus;
}

const FORM_VAZIO: FormState = {
  titulo: "",
  tipo: "artigo",
  categoria: "",
  autor: "",
  resumo: "",
  conteudo: "",
  imagem_capa: "",
  video_url: "",
  destaque: false,
  status: "rascunho",
};

const TIPO_LABEL: Record<PublicacaoTipo, string> = {
  mensagem: "Mensagem",
  estudo: "Estudo",
  artigo: "Artigo",
};

function dataFormatada(iso: string) {
  try {
    return new Date(iso).toLocaleDateString("pt-BR");
  } catch {
    return "";
  }
}

export default function AdminPublicacoes() {
  const router = useRouter();
  const [lista, setLista] = useState<Publicacao[]>([]);
  const [form, setForm] = useState<FormState>(FORM_VAZIO);
  const [editandoId, setEditandoId] = useState<number | null>(null);
  const [formAberto, setFormAberto] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [salvando, setSalvando] = useState(false);
  const [anexos, setAnexos] = useState<AnexoPublicacao[]>([]);
  const [enviandoAnexo, setEnviandoAnexo] = useState(false);
  const inputAnexoRef = useRef<HTMLInputElement>(null);

  const fetchLista = useCallback(async () => {
    setIsLoading(true);
    try {
      const dados = await publicacoesService.listar({ admin: true });
      setLista(dados);
    } catch (error) {
      if (
        error instanceof Error &&
        error.message.toLowerCase().includes("não autorizado")
      ) {
        router.push("/login");
        toast.error("Sessão expirada. Faça login novamente.");
      } else {
        toast.error("Erro ao carregar publicações.");
      }
    } finally {
      setIsLoading(false);
    }
  }, [router]);

  useEffect(() => {
    fetchLista();
  }, [fetchLista]);

  const atualizarCampo = (campo: keyof FormState, valor: string | boolean) => {
    setForm((prev) => ({ ...prev, [campo]: valor } as FormState));
  };

  const nova = () => {
    setForm(FORM_VAZIO);
    setEditandoId(null);
    setAnexos([]);
    setFormAberto(true);
  };

  const editar = async (id: number) => {
    try {
      const pub = await publicacoesService.porId(id);
      setForm({
        titulo: pub.titulo,
        tipo: pub.tipo,
        categoria: pub.categoria || "",
        autor: pub.autor || "",
        resumo: pub.resumo || "",
        conteudo: pub.conteudo || "",
        imagem_capa: pub.imagem_capa || "",
        video_url: pub.video_url || "",
        destaque: pub.destaque,
        status: pub.status,
      });
      setEditandoId(id);
      setAnexos(pub.anexos ?? []);
      setFormAberto(true);
    } catch (error) {
      if (
        error instanceof Error &&
        error.message.toLowerCase().includes("não autorizado")
      ) {
        router.push("/login");
        toast.error("Sessão expirada. Faça login novamente.");
      } else {
        toast.error("Erro ao carregar publicação.");
      }
    }
  };

  const tratarErroAnexo = (error: unknown) => {
    if (
      error instanceof Error &&
      error.message.toLowerCase().includes("não autorizado")
    ) {
      router.push("/login");
      toast.error("Sessão expirada. Faça login novamente.");
      return;
    }
    toast.error(
      error instanceof Error ? error.message : "Erro ao processar anexo.",
    );
  };

  const enviarAnexos = async (arquivos: File[]) => {
    if (arquivos.length === 0 || editandoId === null) return;

    const disponiveis = ANEXO_MAX_POR_PUBLICACAO - anexos.length;
    if (disponiveis <= 0) {
      toast.error(
        `Limite de ${ANEXO_MAX_POR_PUBLICACAO} anexos por publicação atingido.`,
      );
      return;
    }

    const lote = arquivos.slice(0, disponiveis);
    setEnviandoAnexo(true);
    let enviados = 0;

    try {
      for (const arquivo of lote) {
        if (arquivo.size > ANEXO_PDF_MAX_BYTES) {
          toast.error(`"${arquivo.name}" excede o limite de 20 MB.`);
          continue;
        }
        if (
          arquivo.type.startsWith("image/") &&
          arquivo.size > ANEXO_IMAGEM_MAX_BYTES
        ) {
          toast.error(`"${arquivo.name}" excede o limite de 10 MB.`);
          continue;
        }

        const anexo = await anexosService.enviar(editandoId, arquivo);
        setAnexos((prev) => [...prev, anexo]);
        enviados += 1;
      }

      if (arquivos.length > disponiveis) {
        toast.info(
          `Só é possível ter ${ANEXO_MAX_POR_PUBLICACAO} anexos por publicação; os excedentes não foram enviados.`,
        );
      }

      if (enviados > 0) {
        toast.success(
          enviados === 1
            ? "Anexo enviado com sucesso."
            : `${enviados} anexos enviados com sucesso.`,
        );
      }
    } catch (error) {
      tratarErroAnexo(error);
    } finally {
      setEnviandoAnexo(false);
    }
  };

  const removerAnexo = async (id: number) => {
    if (!confirm("Remover este anexo?")) return;

    try {
      await anexosService.remover(id);
      setAnexos((prev) => prev.filter((anexo) => anexo.id !== id));
      toast.success("Anexo removido.");
    } catch (error) {
      tratarErroAnexo(error);
    }
  };

  const excluir = async (id: number) => {
    if (!confirm("Excluir esta publicação?")) return;
    try {
      await publicacoesService.remover(id);
      toast.success("Publicação removida.");
      fetchLista();
    } catch (error) {
      if (
        error instanceof Error &&
        error.message.toLowerCase().includes("não autorizado")
      ) {
        router.push("/login");
        toast.error("Sessão expirada. Faça login novamente.");
        return;
      }
      toast.error(error instanceof Error ? error.message : "Erro ao remover.");
    }
  };

  const salvar = async () => {
    if (!form.titulo.trim()) {
      toast.error("Título é obrigatório.");
      return;
    }
    if (!form.conteudo.trim()) {
      toast.error("Conteúdo é obrigatório.");
      return;
    }
    setSalvando(true);
    try {
      const payload = {
        tipo: form.tipo,
        titulo: form.titulo.trim(),
        categoria: form.categoria.trim(),
        autor: form.autor.trim(),
        resumo: form.resumo.trim(),
        conteudo: form.conteudo.trim(),
        imagem_capa: form.imagem_capa.trim(),
        video_url: form.video_url.trim(),
        destaque: form.destaque,
        status: form.status,
      };
      if (editandoId !== null) {
        await publicacoesService.atualizar(editandoId, payload);
        toast.success("Publicação atualizada.");
      } else {
        await publicacoesService.criar(payload);
        toast.success("Publicação criada.");
      }
      setFormAberto(false);
      fetchLista();
    } catch (error) {
      if (
        error instanceof Error &&
        error.message.toLowerCase().includes("não autorizado")
      ) {
        router.push("/login");
        toast.error("Sessão expirada. Faça login novamente.");
        return;
      }
      toast.error(error instanceof Error ? error.message : "Erro ao salvar.");
    } finally {
      setSalvando(false);
    }
  };

  return (
    <div>
      <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-bronze">
            Painel — Conteúdos
          </p>
          <h1 className="mt-4 max-w-[11ch] font-display text-[clamp(2.5rem,4vw,3.6rem)] font-normal leading-[0.98] tracking-[-0.04em] text-ink">
            Publicações.
          </h1>
          <p className="mt-4 max-w-[46ch] text-sm leading-relaxed text-muted-foreground">
            Gerencie mensagens, estudos e artigos do site.
          </p>
        </div>

        <Button
          onClick={nova}
          variant="brass"
          size="lg"
          className="w-fit gap-2 text-[10px] uppercase tracking-[0.14em]"
        >
          <Plus className="h-4 w-4" aria-hidden="true" />
          Nova publicação
        </Button>
      </div>

      {formAberto && (
        <section
          aria-labelledby="form-publicacao-title"
          className="mt-10 rounded-2xl border border-ink/10 bg-card p-5 md:p-8"
        >
          <div className="mb-6 flex items-center justify-between gap-4 border-b border-ink/10 pb-5">
            <h2
              id="form-publicacao-title"
              className="font-display text-2xl font-normal tracking-[-0.025em] text-ink"
            >
              {editandoId ? "Editar publicação" : "Nova publicação"}
            </h2>
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setFormAberto(false)}
              aria-label="Fechar formulário"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </Button>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            <div className="md:col-span-2">
              <label
                htmlFor="pub-titulo"
                className="text-[10px] font-medium uppercase tracking-[0.14em] text-ink/60"
              >
                Título *
              </label>
              <Input
                id="pub-titulo"
                value={form.titulo}
                onChange={(e) => atualizarCampo("titulo", e.target.value)}
                placeholder="Título da publicação"
                className="mt-2 h-10"
              />
            </div>

            <div>
              <label
                htmlFor="pub-tipo"
                className="text-[10px] font-medium uppercase tracking-[0.14em] text-ink/60"
              >
                Tipo
              </label>
              <select
                id="pub-tipo"
                value={form.tipo}
                onChange={(e) =>
                  atualizarCampo("tipo", e.target.value as PublicacaoTipo)
                }
                className="mt-2 h-10 w-full rounded-md border border-input bg-background px-3 text-base md:text-sm"
              >
                <option value="mensagem">Mensagem</option>
                <option value="estudo">Estudo</option>
                <option value="artigo">Artigo</option>
              </select>
            </div>

            <div>
              <label
                htmlFor="pub-status"
                className="text-[10px] font-medium uppercase tracking-[0.14em] text-ink/60"
              >
                Status
              </label>
              <select
                id="pub-status"
                value={form.status}
                onChange={(e) =>
                  atualizarCampo("status", e.target.value as PublicacaoStatus)
                }
                className="mt-2 h-10 w-full rounded-md border border-input bg-background px-3 text-base md:text-sm"
              >
                <option value="rascunho">Rascunho</option>
                <option value="publicado">Publicado</option>
              </select>
            </div>

            <div>
              <label
                htmlFor="pub-categoria"
                className="text-[10px] font-medium uppercase tracking-[0.14em] text-ink/60"
              >
                Categoria
              </label>
              <Input
                id="pub-categoria"
                value={form.categoria}
                onChange={(e) => atualizarCampo("categoria", e.target.value)}
                placeholder="Ex.: Família, Fé, Oração"
                className="mt-2 h-10"
              />
            </div>

            <div>
              <label
                htmlFor="pub-autor"
                className="text-[10px] font-medium uppercase tracking-[0.14em] text-ink/60"
              >
                Autor
              </label>
              <Input
                id="pub-autor"
                value={form.autor}
                onChange={(e) => atualizarCampo("autor", e.target.value)}
                placeholder="Ex.: Pr. Fulano"
                className="mt-2 h-10"
              />
            </div>

            <div className="md:col-span-2">
              <label
                htmlFor="pub-resumo"
                className="text-[10px] font-medium uppercase tracking-[0.14em] text-ink/60"
              >
                Resumo
              </label>
              <Textarea
                id="pub-resumo"
                value={form.resumo}
                onChange={(e) => atualizarCampo("resumo", e.target.value)}
                placeholder="Breve resumo (aparece no card)"
                className="mt-2 min-h-[80px]"
              />
            </div>

            <div className="md:col-span-2">
              <label
                htmlFor="pub-conteudo"
                className="text-[10px] font-medium uppercase tracking-[0.14em] text-ink/60"
              >
                Conteúdo *
              </label>
              <Textarea
                id="pub-conteudo"
                value={form.conteudo}
                onChange={(e) => atualizarCampo("conteudo", e.target.value)}
                placeholder="Texto completo. Separe parágrafos com linha em branco."
                className="mt-2 min-h-[200px]"
              />
            </div>

            <div>
              <label
                htmlFor="pub-imagem"
                className="text-[10px] font-medium uppercase tracking-[0.14em] text-ink/60"
              >
                Imagem de capa (URL)
              </label>
              <Input
                id="pub-imagem"
                value={form.imagem_capa}
                onChange={(e) => atualizarCampo("imagem_capa", e.target.value)}
                placeholder="https://..."
                className="mt-2 h-10"
              />
            </div>

            <div>
              <label
                htmlFor="pub-video"
                className="text-[10px] font-medium uppercase tracking-[0.14em] text-ink/60"
              >
                Vídeo (URL do YouTube)
              </label>
              <Input
                id="pub-video"
                value={form.video_url}
                onChange={(e) => atualizarCampo("video_url", e.target.value)}
                placeholder="https://youtube.com/watch?v=..."
                className="mt-2 h-10"
              />
            </div>

            <label className="flex items-center gap-2 text-sm text-ink/70 md:col-span-2">
              <input
                type="checkbox"
                checked={form.destaque}
                onChange={(e) => atualizarCampo("destaque", e.target.checked)}
                className="h-4 w-4 accent-ink"
              />
              Destaque (aparece primeiro)
            </label>
          </div>

          <div className="mt-7 flex justify-end gap-2 border-t border-ink/10 pt-6">
            <Button variant="outline" onClick={() => setFormAberto(false)}>
              Cancelar
            </Button>
            <Button onClick={salvar} disabled={salvando} variant="brass">
              {salvando ? "Salvando..." : "Salvar"}
            </Button>
          </div>

          <div className="mt-7 border-t border-ink/10 pt-6">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
              <div>
                <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-bronze">
                  Anexos
                </p>
                <h3 className="mt-2 font-display text-xl font-normal tracking-[-0.02em] text-ink">
                  Imagens e PDFs
                </h3>
                <p className="mt-2 max-w-[56ch] text-xs leading-relaxed text-muted-foreground">
                  Imagens JPG, PNG, WebP ou AVIF até 10 MB; PDFs até 20 MB. Até{" "}
                  {ANEXO_MAX_POR_PUBLICACAO} anexos por publicação.
                </p>
              </div>

              {editandoId !== null && (
                <div className="shrink-0">
                  <input
                    ref={inputAnexoRef}
                    id="pub-anexos"
                    type="file"
                    multiple
                    accept={ANEXO_ACCEPT}
                    className="sr-only"
                    onChange={(e) => {
                      const arquivos = e.target.files
                        ? Array.from(e.target.files)
                        : [];
                      e.target.value = "";
                      void enviarAnexos(arquivos);
                    }}
                  />
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={() => inputAnexoRef.current?.click()}
                    disabled={enviandoAnexo}
                    className="h-10 gap-2 text-[10px] uppercase tracking-[0.12em]"
                  >
                    {enviandoAnexo ? (
                      <Loader2
                        className="h-4 w-4 animate-spin"
                        aria-hidden="true"
                      />
                    ) : (
                      <Upload className="h-4 w-4" aria-hidden="true" />
                    )}
                    {enviandoAnexo ? "Enviando..." : "Adicionar arquivos"}
                  </Button>
                </div>
              )}
            </div>

            {editandoId === null ? (
              <p className="mt-4 rounded-xl border border-dashed border-ink/15 bg-ivory/60 px-4 py-3 text-xs leading-relaxed text-muted-foreground">
                Salve a publicação primeiro para adicionar imagens e PDFs.
              </p>
            ) : anexos.length > 0 ? (
              <ul className="mt-4 space-y-2">
                {anexos.map((anexo) => (
                  <li
                    key={anexo.id}
                    className="flex items-center justify-between gap-3 rounded-xl border border-ink/10 bg-ivory/60 px-4 py-3"
                  >
                    <div className="flex min-w-0 items-center gap-3">
                      {anexo.tipo === "imagem" ? (
                        <ImageIcon
                          className="h-4 w-4 shrink-0 text-bronze"
                          aria-hidden="true"
                        />
                      ) : (
                        <FileText
                          className="h-4 w-4 shrink-0 text-bronze"
                          aria-hidden="true"
                        />
                      )}
                      <a
                        href={anexo.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="truncate text-sm text-ink hover:underline"
                      >
                        {anexo.nome_original}
                      </a>
                      <span className="shrink-0 text-[10px] uppercase tracking-[0.12em] text-muted-foreground">
                        {formatarTamanho(anexo.tamanho)}
                      </span>
                    </div>
                    <Button
                      type="button"
                      variant="ghost"
                      size="icon"
                      className="text-muted-foreground hover:text-destructive"
                      onClick={() => removerAnexo(anexo.id)}
                      aria-label={`Remover ${anexo.nome_original}`}
                      title="Remover anexo"
                    >
                      <Trash2 className="h-4 w-4" aria-hidden="true" />
                    </Button>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="mt-4 text-xs leading-relaxed text-muted-foreground">
                Nenhum anexo enviado ainda. Envie imagens para a galeria ou PDFs
                para download.
              </p>
            )}
          </div>
        </section>
      )}

      {isLoading ? (
        <div className="flex items-center justify-center gap-3 py-20 text-muted-foreground">
          <Loader2 className="h-5 w-5 animate-spin text-bronze" />
          Carregando publicações...
        </div>
      ) : lista.length > 0 ? (
        <div className="mt-10 border-t border-ink/10">
          {lista.map((item) => (
            <article
              key={item.id}
              className="flex items-start justify-between gap-4 border-b border-ink/10 py-6"
            >
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[10px] uppercase tracking-[0.14em]">
                  <span className="font-medium text-bronze">
                    {TIPO_LABEL[item.tipo]}
                  </span>
                  <span
                    className={
                      item.status === "publicado"
                        ? "text-emerald-700"
                        : "text-ink/40"
                    }
                  >
                    {item.status === "publicado" ? "Publicado" : "Rascunho"}
                  </span>
                  {item.destaque && <span className="text-river">Destaque</span>}
                </div>

                <h2 className="mt-2 font-display text-2xl font-normal leading-tight tracking-[-0.025em] text-ink">
                  {item.titulo}
                </h2>
                <p className="mt-2 text-[10px] uppercase tracking-[0.14em] text-muted-foreground">
                  {dataFormatada(item.data_publicacao)} · {item.visualizacoes}{" "}
                  visualizações
                </p>
              </div>

              <div className="flex shrink-0 gap-1">
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => editar(item.id)}
                  title="Editar"
                  aria-label={`Editar ${item.titulo}`}
                >
                  <Pencil className="h-4 w-4" aria-hidden="true" />
                </Button>
                <Button
                  variant="ghost"
                  size="icon"
                  className="text-destructive hover:text-destructive"
                  onClick={() => excluir(item.id)}
                  title="Excluir"
                  aria-label={`Excluir ${item.titulo}`}
                >
                  <Trash2 className="h-4 w-4" aria-hidden="true" />
                </Button>
              </div>
            </article>
          ))}
        </div>
      ) : (
        <div className="mt-10 border-t border-ink/10 py-16">
          <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-bronze">
            Nenhuma publicação
          </p>
          <h2 className="mt-4 max-w-[14ch] font-display text-3xl font-normal leading-[1] tracking-[-0.035em] text-ink">
            A biblioteca está vazia.
          </h2>
          <p className="mt-4 max-w-[46ch] text-sm leading-relaxed text-muted-foreground">
            Crie a primeira publicação para começar a alimentar a página de
            conteúdos do site.
          </p>
          <Button onClick={nova} variant="brass" className="mt-6 gap-2">
            <Plus className="h-4 w-4" aria-hidden="true" />
            Nova publicação
          </Button>
        </div>
      )}
    </div>
  );
}
