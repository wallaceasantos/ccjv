import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";

const REVALIDATE_SEGUNDOS = 300;

const CANAL = process.env.YOUTUBE_CHANNEL_ID || "@igrejacomunidadecristajesu8991";
const CHAVE_API = process.env.YOUTUBE_API_KEY || "";
const MODO_MANUAL = process.env.LIVE_MANUAL === "true";

const EMBED_PADRAO = `https://www.youtube.com/embed/live_stream?channel=${encodeURIComponent(CANAL)}`;

export async function GET() {
  if (MODO_MANUAL) {
    return NextResponse.json({ isLive: true, embedUrl: EMBED_PADRAO });
  }

  // Sem chave de API: responde offline (mesmo comportamento do modo manual
  // desligado no PHP).
  if (!CHAVE_API) {
    return NextResponse.json({ isLive: false, embedUrl: EMBED_PADRAO });
  }

  try {
    const url =
      "https://www.googleapis.com/youtube/v3/search" +
      `?part=snippet&channelId=${encodeURIComponent(CANAL)}` +
      `&eventType=live&type=video&key=${CHAVE_API}`;

    const resposta = await fetch(url, { next: { revalidate: REVALIDATE_SEGUNDOS } });

    if (!resposta.ok) {
      console.error("YouTube API respondeu com erro:", resposta.status);
      return NextResponse.json({ isLive: false, embedUrl: EMBED_PADRAO });
    }

    const dados = (await resposta.json()) as {
      items?: { id?: { videoId?: string } }[];
    };

    const videoId = dados.items?.[0]?.id?.videoId;

    if (!videoId) {
      return NextResponse.json({ isLive: false, embedUrl: EMBED_PADRAO });
    }

    return NextResponse.json({
      isLive: true,
      embedUrl: `https://www.youtube.com/embed/${videoId}`,
    });
  } catch (error) {
    console.error("Falha ao consultar o YouTube:", error);
    return NextResponse.json({ isLive: false, embedUrl: EMBED_PADRAO });
  }
}
