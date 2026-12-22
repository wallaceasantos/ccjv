import Hero from "@/components/home/Hero";
import Welcome from "@/components/home/Welcome";
import Schedule from "@/components/home/Schedule";
import Highlights from "@/components/home/Highlights";
import LatestContent from "@/components/home/LatestContent";
import VisitCta from "@/components/home/VisitCta";
import { listarUltimasPublicacoes } from "@/lib/server-api";
import { proximoEncontro } from "@/lib/encontros";
import type { Publicacao } from "@/services/publicacoes.service";

export const dynamic = "force-dynamic";

export default async function Home() {
  let publicacoes: Publicacao[] = [];

  try {
    publicacoes = await listarUltimasPublicacoes(3);
  } catch (error) {
    console.error("Erro ao carregar últimas publicações:", error);
  }

  return (
    <>
      <Hero proximo={proximoEncontro()} />
      <Welcome />
      <Schedule />
      <Highlights />
      <LatestContent publicacoes={publicacoes} />
      <VisitCta />
    </>
  );
}
