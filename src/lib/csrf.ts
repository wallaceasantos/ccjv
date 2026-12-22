function hostPermitido(request: Request, origem: URL): boolean {
  const candidatos = [
    request.headers.get("host"),
    ...(request.headers.get("x-forwarded-host")?.split(",") ?? []),
  ]
    .map((host) => host?.trim().toLowerCase() ?? "")
    .filter(Boolean);

  return candidatos.includes(origem.host.toLowerCase());
}

function mesmaOrigem(request: Request): boolean {
  const fetchSite = request.headers.get("sec-fetch-site");
  if (fetchSite === "cross-site") return false;

  const origem = request.headers.get("origin");
  if (!origem) return true;

  try {
    return hostPermitido(request, new URL(origem));
  } catch {
    return false;
  }
}

export function bloqueioCsrf(request: Request): Response | null {
  if (mesmaOrigem(request)) return null;
  return Response.json(
    { erro: "Origem não permitida." },
    { status: 403 },
  );
}
