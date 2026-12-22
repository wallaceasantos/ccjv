"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Loader2, Save, Send, Mail, KeyRound } from "lucide-react";
import { toast } from "sonner";
import {
  configuracoesService,
  Configuracoes,
  SalvarConfiguracoesDTO,
} from "@/services/configuracoes.service";
import { authService } from "@/services/auth.service";
import { cn } from "@/lib/utils";

export default function AdminConfiguracoes() {
  const [form, setForm] = useState<Configuracoes>({
    telegram_bot_token_configurado: false,
    telegram_chat_id: "",
    email_relatorio: "",
  });
  const [novoToken, setNovoToken] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const [salvando, setSalvando] = useState(false);
  const [senhaAtual, setSenhaAtual] = useState("");
  const [novaSenha, setNovaSenha] = useState("");
  const [confirmarSenha, setConfirmarSenha] = useState("");
  const [alterandoSenha, setAlterandoSenha] = useState(false);

  useEffect(() => {
    const carregar = async () => {
      setIsLoading(true);
      try {
        const cfg = await configuracoesService.buscar();
        setForm(cfg);
      } catch (error) {
        toast.error(
          error instanceof Error
            ? error.message
            : "Erro ao carregar configurações.",
        );
      } finally {
        setIsLoading(false);
      }
    };

    carregar();
  }, []);

  const atualizar = (
    campo: "telegram_chat_id" | "email_relatorio",
    valor: string,
  ) => {
    setForm((prev) => ({ ...prev, [campo]: valor }));
  };

  const salvar = async () => {
    setSalvando(true);
    try {
      const payload: SalvarConfiguracoesDTO = {
        telegram_chat_id: form.telegram_chat_id,
        email_relatorio: form.email_relatorio,
      };
      if (novoToken.trim() !== "") {
        payload.telegram_bot_token = novoToken.trim();
      }
      await configuracoesService.salvar(payload);
      if (novoToken.trim() !== "") {
        setForm((prev) => ({
          ...prev,
          telegram_bot_token_configurado: true,
        }));
      }
      setNovoToken("");
      toast.success("Configurações salvas com sucesso!");
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Erro ao salvar.");
    } finally {
      setSalvando(false);
    }
  };

  const alterarSenha = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (novaSenha.length < 8) {
      toast.error("A nova senha deve ter pelo menos 8 caracteres.");
      return;
    }
    if (novaSenha !== confirmarSenha) {
      toast.error("A confirmação da nova senha não confere.");
      return;
    }
    if (!senhaAtual) {
      toast.error("Informe a senha atual.");
      return;
    }

    setAlterandoSenha(true);
    try {
      const result = await authService.alterarSenha({
        senha_atual: senhaAtual,
        nova_senha: novaSenha,
      });

      if (result.sucesso) {
        toast.success(result.mensagem || "Senha alterada com sucesso.");
        setSenhaAtual("");
        setNovaSenha("");
        setConfirmarSenha("");
      } else {
        toast.error(result.erro || "Erro ao alterar senha.");
      }
    } finally {
      setAlterandoSenha(false);
    }
  };

  return (
    <div>
      <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-bronze">
        Painel — Configurações
      </p>
      <h1 className="mt-4 max-w-[13ch] font-display text-[clamp(2.5rem,4vw,3.6rem)] font-normal leading-[0.98] tracking-[-0.04em] text-ink">
        Configurações de envio.
      </h1>
      <p className="mt-4 max-w-[48ch] text-sm leading-relaxed text-muted-foreground">
        Configure o Telegram e o e-mail que receberão os relatórios de pedidos de
        oração.
      </p>

      <section className="mt-10 max-w-3xl rounded-2xl border border-ink/10 bg-card p-5 md:p-8">
        {isLoading ? (
          <div className="flex items-center justify-center gap-3 py-12 text-muted-foreground">
            <Loader2 className="h-5 w-5 animate-spin text-bronze" />
            Carregando configurações...
          </div>
        ) : (
          <div className="space-y-8">
            <div>
              <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-bronze">
                01 — Telegram
              </p>
              <h2 className="mt-3 flex items-center gap-2 font-display text-2xl font-normal tracking-[-0.025em] text-ink">
                <Send className="h-4 w-4 text-bronze" aria-hidden="true" />
                Bot e chat
              </h2>

              <div className="mt-5 space-y-5">
                <div>
                  <label
                    htmlFor="telegram-token"
                    className="text-[10px] font-medium uppercase tracking-[0.14em] text-ink/60"
                  >
                    Bot Token
                  </label>
                  <Input
                    id="telegram-token"
                    type="password"
                    value={novoToken}
                    onChange={(e) => setNovoToken(e.target.value)}
                    placeholder={
                      form.telegram_bot_token_configurado
                        ? "Token já configurado. Deixe em branco para manter."
                        : "Informe o token do BotFather"
                    }
                    className="mt-2 h-10"
                  />
                  <p
                    className={cn(
                      "mt-2 text-xs leading-relaxed",
                      form.telegram_bot_token_configurado
                        ? "text-emerald-700"
                        : "text-bronze",
                    )}
                  >
                    {form.telegram_bot_token_configurado
                      ? "Token configurado. O valor não é exibido por segurança."
                      : "Nenhum token configurado. Informe o token criado no @BotFather."}
                  </p>
                </div>

                <div>
                  <label
                    htmlFor="telegram-chat"
                    className="text-[10px] font-medium uppercase tracking-[0.14em] text-ink/60"
                  >
                    Chat ID
                  </label>
                  <Input
                    id="telegram-chat"
                    value={form.telegram_chat_id}
                    onChange={(e) =>
                      atualizar("telegram_chat_id", e.target.value)
                    }
                    placeholder="123456789"
                    className="mt-2 h-10"
                  />
                  <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
                    ID do chat/grupo que receberá os relatórios.
                  </p>
                </div>
              </div>
            </div>

            <div className="h-px bg-ink/10" />

            <div>
              <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-bronze">
                02 — E-mail
              </p>
              <h2 className="mt-3 flex items-center gap-2 font-display text-2xl font-normal tracking-[-0.025em] text-ink">
                <Mail className="h-4 w-4 text-bronze" aria-hidden="true" />
                Destinatário dos relatórios
              </h2>

              <div className="mt-5">
                <label
                  htmlFor="email-relatorio"
                  className="text-[10px] font-medium uppercase tracking-[0.14em] text-ink/60"
                >
                  E-mail
                </label>
                <Input
                  id="email-relatorio"
                  value={form.email_relatorio}
                  onChange={(e) =>
                    atualizar("email_relatorio", e.target.value)
                  }
                  placeholder="informe o e-mail de destino"
                  className="mt-2 h-10"
                />
                <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
                  E-mail que receberá o relatório completo de pedidos.
                </p>
              </div>
            </div>

            <div className="flex justify-end border-t border-ink/10 pt-6">
              <Button
                onClick={salvar}
                disabled={salvando}
                variant="brass"
                className="gap-2"
              >
                {salvando ? (
                  "Salvando..."
                ) : (
                  <>
                    <Save className="h-4 w-4" aria-hidden="true" />
                    Salvar configurações
                  </>
                )}
              </Button>
            </div>
          </div>
        )}
      </section>

      <section
        aria-labelledby="seguranca-title"
        className="mt-8 max-w-3xl rounded-2xl border border-ink/10 bg-card p-5 md:p-8"
      >
        <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-bronze">
          03 — Segurança
        </p>
        <h2
          id="seguranca-title"
          className="mt-3 flex items-center gap-2 font-display text-2xl font-normal tracking-[-0.025em] text-ink"
        >
          <KeyRound className="h-4 w-4 text-bronze" aria-hidden="true" />
          Alterar senha
        </h2>
        <p className="mt-3 max-w-[52ch] text-sm leading-relaxed text-muted-foreground">
          Ao alterar a senha, as sessões abertas em outros dispositivos são
          encerradas.
        </p>

        <form onSubmit={alterarSenha} className="mt-6 space-y-5">
          <div>
            <label
              htmlFor="senha-atual"
              className="text-[10px] font-medium uppercase tracking-[0.14em] text-ink/60"
            >
              Senha atual
            </label>
            <Input
              id="senha-atual"
              type="password"
              value={senhaAtual}
              onChange={(e) => setSenhaAtual(e.target.value)}
              autoComplete="current-password"
              className="mt-2 h-10"
              disabled={alterandoSenha}
            />
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            <div>
              <label
                htmlFor="nova-senha"
                className="text-[10px] font-medium uppercase tracking-[0.14em] text-ink/60"
              >
                Nova senha
              </label>
              <Input
                id="nova-senha"
                type="password"
                value={novaSenha}
                onChange={(e) => setNovaSenha(e.target.value)}
                autoComplete="new-password"
                className="mt-2 h-10"
                disabled={alterandoSenha}
              />
            </div>
            <div>
              <label
                htmlFor="confirmar-senha"
                className="text-[10px] font-medium uppercase tracking-[0.14em] text-ink/60"
              >
                Confirmar nova senha
              </label>
              <Input
                id="confirmar-senha"
                type="password"
                value={confirmarSenha}
                onChange={(e) => setConfirmarSenha(e.target.value)}
                autoComplete="new-password"
                className="mt-2 h-10"
                disabled={alterandoSenha}
              />
            </div>
          </div>
          <p className="text-xs leading-relaxed text-muted-foreground">
            A senha deve ter entre 8 e 72 caracteres.
          </p>

          <div className="flex justify-end border-t border-ink/10 pt-6">
            <Button
              type="submit"
              disabled={alterandoSenha}
              variant="brass"
              className="gap-2"
            >
              {alterandoSenha ? (
                "Alterando..."
              ) : (
                <>
                  <KeyRound className="h-4 w-4" aria-hidden="true" />
                  Alterar senha
                </>
              )}
            </Button>
          </div>
        </form>
      </section>
    </div>
  );
}
