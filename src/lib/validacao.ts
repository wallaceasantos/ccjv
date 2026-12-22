const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function emailValido(valor: unknown): boolean {
  const email = String(valor ?? "").trim();
  return email.length > 0 && email.length <= 255 && EMAIL_REGEX.test(email);
}

const HOSTS_IPV4_PRIVADOS = [
  /^10\./,
  /^127\./,
  /^169\.254\./,
  /^192\.168\./,
  /^172\.(1[6-9]|2\d|3[01])\./,
];

const HOSTS_YOUTUBE = new Set([
  "youtube.com",
  "www.youtube.com",
  "m.youtube.com",
  "music.youtube.com",
  "www.youtube-nocookie.com",
  "youtu.be",
]);

function hostPrivado(hostname: string): boolean {
  const host = hostname.toLowerCase().replace(/^\[|\]$/g, "");

  if (
    host === "localhost" ||
    host.endsWith(".local") ||
    host.endsWith(".internal")
  ) {
    return true;
  }

  if (host.includes(":")) {
    return (
      host === "::1" ||
      host.startsWith("fc") ||
      host.startsWith("fd") ||
      host.startsWith("fe80:")
    );
  }

  return HOSTS_IPV4_PRIVADOS.some((padrao) => padrao.test(host));
}

export function limparUrl(
  valor: unknown,
  opcoes: { permitirRelativa?: boolean; apenasYoutube?: boolean } = {},
): string {
  const bruto = String(valor ?? "").trim().slice(0, 500);
  if (!bruto) return "";

  if (
    opcoes.permitirRelativa &&
    bruto.startsWith("/") &&
    !bruto.startsWith("//")
  ) {
    return bruto;
  }

  let url: URL;
  try {
    url = new URL(bruto);
  } catch {
    return "";
  }

  if (url.protocol !== "https:") return "";
  if (url.username || url.password) return "";
  if (!url.hostname || hostPrivado(url.hostname)) return "";

  if (opcoes.apenasYoutube) {
    const host = url.hostname.toLowerCase();
    if (!HOSTS_YOUTUBE.has(host) && !host.endsWith(".youtube.com")) return "";
  }

  return url.toString();
}

export function celulaCsv(valor: unknown): string {
  let texto = String(valor ?? "");
  if (/^[=+\-@\t\r]/.test(texto)) texto = `'${texto}`;
  return `"${texto.replace(/"/g, '""')}"`;
}
