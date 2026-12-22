"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { api } from "@/lib/api";

type Status = "loading" | "live" | "offline";

export default function LivePlayer() {
  const [status, setStatus] = useState<Status>("loading");
  const [embedUrl, setEmbedUrl] = useState(api.youtube.getEmbedUrl());

  useEffect(() => {
    let ativo = true;

    const verificarLive = async () => {
      try {
        const resposta = await fetch(api.liveStatus, { cache: "no-store" });
        if (!resposta.ok) {
          if (ativo) setStatus("offline");
          return;
        }

        const dados = (await resposta.json()) as {
          isLive?: boolean;
          embedUrl?: string;
        };

        if (!ativo) return;
        setStatus(dados.isLive ? "live" : "offline");
        if (dados.embedUrl) setEmbedUrl(dados.embedUrl);
      } catch {
        if (ativo) setStatus("offline");
      }
    };

    verificarLive();
    const intervalo = setInterval(verificarLive, 120000);

    return () => {
      ativo = false;
      clearInterval(intervalo);
    };
  }, []);

  const aoVivo = status === "live";

  return (
    <div className="w-full">
      <div className="mb-4 flex items-center justify-between gap-4 text-[10px] uppercase tracking-[0.18em] text-ivory/60">
        <span
          className="inline-flex items-center gap-2"
          role="status"
          aria-live="polite"
        >
          <span
            className={`relative flex h-1.5 w-1.5 ${aoVivo ? "" : "opacity-60"}`}
            aria-hidden="true"
          >
            {aoVivo && (
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-live opacity-75 motion-reduce:hidden" />
            )}
            <span
              className={`relative inline-flex h-1.5 w-1.5 rounded-full ${
                aoVivo ? "bg-live" : "bg-ivory/40"
              }`}
            />
          </span>
          {status === "live"
            ? "Ao vivo agora"
            : status === "loading"
              ? "Verificando transmissão..."
              : "Fora do ar"}
        </span>

        <Link
          href={api.social.youtube}
          target="_blank"
          rel="noopener noreferrer"
          className="text-ivory/70 transition-colors hover:text-ivory"
        >
          YouTube <span aria-hidden="true">↗</span>
        </Link>
      </div>

      <div className="relative aspect-video w-full overflow-hidden rounded-2xl border border-ivory/10 bg-black">
        {aoVivo ? (
          <iframe
            src={embedUrl}
            title="Transmissão ao vivo da Comunidade Cristã Jesus é a Vitória"
            className="absolute inset-0 h-full w-full"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
          />
        ) : (
          <>
            <Image
              src="/images/hero-worship.webp"
              alt=""
              fill
              priority
              sizes="(min-width: 1024px) 500px, 92vw"
              className="object-cover object-center"
            />
            <div className="absolute inset-0 bg-ink/70" aria-hidden="true" />

            <div className="absolute inset-0 flex flex-col justify-end p-5 md:p-7">
              <p className="text-[10px] uppercase tracking-[0.18em] text-brass-light">
                Canal no YouTube
              </p>
              <p className="mt-3 max-w-[25ch] font-display text-2xl font-normal leading-tight tracking-[-0.025em] text-ivory md:text-[1.75rem]">
                {status === "loading"
                  ? "Verificando a transmissão..."
                  : "Os cultos continuam no canal."}
              </p>
              <div className="mt-5">
                <Button
                  asChild
                  variant="light"
                  size="sm"
                  className="h-9 rounded-full px-4 text-[10px] uppercase tracking-[0.14em]"
                >
                  <a
                    href={api.social.youtube}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Abrir no YouTube <span aria-hidden="true">↗</span>
                  </a>
                </Button>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
