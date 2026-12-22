import type { MetadataRoute } from "next";
import { config } from "@/lib/config";

const ROTAS_ESTATICAS = [
  "",
  "/nossa-historia",
  "/lideranca",
  "/agenda",
  "/eventos",
  "/calendario-2026",
  "/ao-vivo",
  "/pedidos-oracao",
  "/doacoes",
  "/conteudos",
  "/contato",
  "/politica-privacidade",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const base = config.siteUrl.replace(/\/$/, "");
  const agora = new Date();

  return ROTAS_ESTATICAS.map((rota) => ({
    url: `${base}${rota}`,
    lastModified: agora,
    changeFrequency: rota === "" ? "weekly" : "monthly",
    priority: rota === "" ? 1 : 0.7,
  }));
}
