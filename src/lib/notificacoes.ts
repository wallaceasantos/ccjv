import nodemailer from "nodemailer";
import { prisma } from "@/lib/db";

export function escapeHtml(valor: unknown): string {
  return String(valor ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

/** Lê uma configuração do banco com fallback para variável de ambiente. */
export async function obterConfiguracao(chave: string, fallback = ""): Promise<string> {
  try {
    const registro = await prisma.configuracao.findUnique({ where: { chave } });
    if (registro?.valor) return registro.valor;
  } catch (error) {
    console.error(`Falha ao ler configuração "${chave}":`, error);
  }

  const porAmbiente: Record<string, string | undefined> = {
    telegram_bot_token: process.env.TELEGRAM_BOT_TOKEN,
    telegram_chat_id: process.env.TELEGRAM_CHAT_ID,
    email_relatorio: process.env.EMAIL_RELATORIO,
  };

  return porAmbiente[chave] ?? fallback;
}

interface CredenciaisTelegram {
  token: string;
  chatId: string;
}

async function credenciaisTelegram(): Promise<CredenciaisTelegram | null> {
  const token = await obterConfiguracao("telegram_bot_token");
  const chatId = await obterConfiguracao("telegram_chat_id");

  if (!token || !chatId) return null;

  return { token, chatId };
}

export async function enviarTelegram(texto: string): Promise<boolean> {
  const credenciais = await credenciaisTelegram();

  if (!credenciais) {
    console.warn("Telegram não configurado; notificação ignorada.");
    return false;
  }

  try {
    const resposta = await fetch(
      `https://api.telegram.org/bot${credenciais.token}/sendMessage`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          chat_id: credenciais.chatId,
          text: texto,
          parse_mode: "HTML",
          disable_web_page_preview: true,
        }),
      },
    );

    if (!resposta.ok) {
      console.error("Telegram respondeu com erro:", await resposta.text());
      return false;
    }

    return true;
  } catch (error) {
    console.error("Falha ao enviar mensagem no Telegram:", error);
    return false;
  }
}

/**
 * Divide mensagens longas no limite do Telegram (~4096 caracteres).
 * Retorna false se qualquer bloco falhar (Telegram não configurado ou erro).
 */
export async function enviarTelegramEmBlocos(blocos: string[]): Promise<boolean> {
  let buffer = "";
  let sucesso = true;

  const enviarBuffer = async () => {
    if (buffer && !(await enviarTelegram(buffer))) sucesso = false;
    buffer = "";
  };

  for (const bloco of blocos) {
    if (buffer.length + bloco.length > 4000) {
      await enviarBuffer();
    }
    buffer += bloco;
  }

  await enviarBuffer();
  return sucesso;
}

function transporte() {
  const host = process.env.SMTP_HOST;
  if (!host) return null;

  const porta = Number(process.env.SMTP_PORT ?? 587);

  return nodemailer.createTransport({
    host,
    port: porta,
    secure: porta === 465,
    auth: process.env.SMTP_USER
      ? { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS }
      : undefined,
  });
}

export async function enviarEmail(params: {
  para: string;
  assunto: string;
  html: string;
  replyTo?: string;
}): Promise<boolean> {
  const cliente = transporte();

  if (!cliente) {
    console.warn("SMTP não configurado; e-mail ignorado.", {
      para: params.para,
      assunto: params.assunto,
    });
    return false;
  }

  const remetente = process.env.EMAIL_FROM ?? "no-reply@ccjv.com.br";

  try {
    await cliente.sendMail({
      from: `"Comunidade Cristã Jesus é a Vitória" <${remetente}>`,
      to: params.para,
      subject: params.assunto,
      html: params.html,
      replyTo: params.replyTo ?? remetente,
    });
    return true;
  } catch (error) {
    console.error("Falha ao enviar e-mail:", error);
    return false;
  }
}

export function htmlConfirmacaoPedido(nome: string): string {
  return `
    <html>
    <body style="font-family: Arial, sans-serif; color: #333;">
      <div style="max-width: 600px; margin: 0 auto; border: 1px solid #eee; padding: 20px; border-radius: 8px;">
        <h2 style="color: #0056b3;">Olá, ${escapeHtml(nome)}!</h2>
        <p>A Paz do Senhor Jesus.</p>
        <p>Recebemos seu pedido de oração. Nossa equipe de intercessão já foi notificada.</p>
        <br>
        <p><strong>Comunidade Cristã Jesus é a Vitória</strong></p>
      </div>
    </body>
    </html>`;
}

export function htmlPedidoAdmin(pedido: {
  nome: string;
  email?: string | null;
  telefone?: string | null;
  categoria: string;
  tema?: string | null;
  oracao: string;
}): string {
  return `
    <html>
    <body style="font-family: Arial, sans-serif;">
      <h3>🔔 Novo Pedido Recebido pelo Site</h3>
      <p><strong>Nome:</strong> ${escapeHtml(pedido.nome)}</p>
      <p><strong>Email:</strong> ${pedido.email ? escapeHtml(pedido.email) : "N/A"}</p>
      <p><strong>Telefone:</strong> ${pedido.telefone ? escapeHtml(pedido.telefone) : "N/A"}</p>
      <p><strong>Categoria:</strong> ${escapeHtml(pedido.categoria)}</p>
      <p><strong>Tema:</strong> ${escapeHtml(pedido.tema)}</p>
      <hr>
      <p><strong>Pedido:</strong><br>${escapeHtml(pedido.oracao).replace(/\n/g, "<br>")}</p>
    </body>
    </html>`;
}

export interface PedidoParaRelatorio {
  id: number;
  nome: string;
  email?: string | null;
  telefone?: string | null;
  categoria: string;
  tema?: string | null;
  oracao: string;
  data?: Date | null;
}

function formatarData(data?: Date | null): string {
  if (!data) return "";
  return new Date(data).toLocaleDateString("pt-BR");
}

export function htmlRelatorioPedidos(pedidos: PedidoParaRelatorio[]): string {
  const linhas = pedidos
    .map(
      (p) => `
        <tr>
          <td>${p.id}</td>
          <td>${escapeHtml(p.nome)}</td>
          <td>${escapeHtml(p.categoria)}</td>
          <td>${escapeHtml(p.tema)}</td>
          <td>${formatarData(p.data)}</td>
          <td>${escapeHtml(p.oracao).replace(/\n/g, "<br>")}</td>
          <td>${escapeHtml(p.email)}<br>${escapeHtml(p.telefone)}</td>
        </tr>`,
    )
    .join("");

  return `
    <html>
    <head>
      <style>
        body { font-family: Arial, sans-serif; }
        table { border-collapse: collapse; width: 100%; margin-top: 20px; }
        th, td { border: 1px solid #dddddd; text-align: left; padding: 10px; font-size: 14px; }
        th { background-color: #f2f2f2; color: #333; }
        tr:nth-child(even) { background-color: #f9f9f9; }
        .header { background-color: #0f172a; color: white; padding: 20px; text-align: center; }
      </style>
    </head>
    <body>
      <div class="header">
        <h2>Relatório de Pedidos de Oração</h2>
        <p>Gerado em: ${new Date().toLocaleString("pt-BR")}</p>
      </div>
      <p>Segue abaixo a lista atualizada de todos os pedidos registrados no sistema.</p>
      <p><strong>Total de registros:</strong> ${pedidos.length}</p>
      <table>
        <tr>
          <th>ID</th><th>Nome</th><th>Categoria</th><th>Tema</th>
          <th>Data</th><th>Oração</th><th>Contato</th>
        </tr>
        ${linhas}
      </table>
      <p style="margin-top: 20px; font-size: 12px; color: #666;">
        Este é um e-mail automático do sistema Jesus Vitória Connect.
      </p>
    </body>
    </html>`;
}

export function blocosTelegram(pedidos: PedidoParaRelatorio[], titulo: string): string[] {
  const cabecalho =
    `${titulo}\n📅 ${new Date().toLocaleString("pt-BR")}\n📊 Total: <b>${pedidos.length}</b>\n\n`;

  const blocos = pedidos.map((p) => {
    const oracao = escapeHtml(p.oracao);
    const resumo = oracao.length > 300 ? `${oracao.slice(0, 300)}...` : oracao;

    let bloco = `🆔 <b>#${p.id}</b> - ${escapeHtml(p.nome)}\n`;
    bloco += `📅 ${formatarData(p.data)}\n`;
    bloco += `🏷 ${escapeHtml(p.categoria)} | ${escapeHtml(p.tema)}\n`;
    if (p.telefone) bloco += `📞 ${escapeHtml(p.telefone)}\n`;
    bloco += `💬 ${resumo}\n`;
    bloco += "--------------------------------\n";
    return bloco;
  });

  return [cabecalho, ...blocos];
}
