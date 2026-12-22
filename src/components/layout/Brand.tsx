import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";

interface BrandProps {
  /** "on-dark" usa texto marfim; "on-light" usa texto tinta. */
  tone?: "on-dark" | "on-light";
  className?: string;
  onClick?: () => void;
  priority?: boolean;
  /** Destino do lockup. Padrão: página inicial. */
  href?: string;
  ariaLabel?: string;
}

/**
 * Lockup da marca: emblema + nome. Não usa heading para não duplicar o h1
 * das páginas (o título principal é sempre o da página).
 */
export default function Brand({
  tone = "on-dark",
  className,
  onClick,
  priority = false,
  href = "/",
  ariaLabel = "Comunidade Cristã Jesus é a Vitória — página inicial",
}: BrandProps) {
  const onDark = tone === "on-dark";

  return (
    <Link
      href={href}
      onClick={onClick}
      aria-label={ariaLabel}
      className={cn("group inline-flex shrink-0 items-center gap-3", className)}
    >
      <Image
        src="/images/church-logo-512.png"
        alt=""
        width={96}
        height={96}
        priority={priority}
        sizes="(min-width: 768px) 44px, 40px"
        className={cn(
          "h-10 w-10 rounded-full object-cover ring-1 transition-transform md:h-11 md:w-11",
          onDark ? "ring-brass/60" : "ring-ink/15",
        )}
      />
      <span className="flex flex-col leading-none">
        <span
          className={cn(
            "font-display text-[19px] font-normal tracking-[-0.025em] md:text-[22px]",
            onDark ? "text-ivory" : "text-ink",
          )}
        >
          Jesus é a Vitória
        </span>
        <span
          className={cn(
            "mt-1.5 text-[8px] font-medium uppercase tracking-[0.2em] md:text-[9px]",
            onDark ? "text-ivory/55" : "text-muted-foreground",
          )}
        >
          Comunidade Cristã
        </span>
      </span>
    </Link>
  );
}
