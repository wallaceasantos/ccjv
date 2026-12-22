import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type Tone = "ivory" | "sand" | "ink";

interface PageIntroProps {
  eyebrow: string;
  title: ReactNode;
  description?: ReactNode;
  tone?: Tone;
  aside?: ReactNode;
  children?: ReactNode;
}

const tones: Record<
  Tone,
  {
    section: string;
    label: string;
    line: string;
    title: string;
    description: string;
  }
> = {
  ivory: {
    section: "bg-ivory text-ink",
    label: "text-bronze",
    line: "bg-bronze/65",
    title: "text-ink [&_em]:text-bronze",
    description: "text-muted-foreground",
  },
  sand: {
    section: "bg-sand text-ink",
    label: "text-bronze",
    line: "bg-bronze/65",
    title: "text-ink [&_em]:text-bronze",
    description: "text-ink/70",
  },
  ink: {
    section: "bg-ink text-ivory",
    label: "text-brass-light",
    line: "bg-brass",
    title: "text-ivory [&_em]:text-brass-light",
    description: "text-ivory/70",
  },
};

export default function PageIntro({
  eyebrow,
  title,
  description,
  tone = "ivory",
  aside,
  children,
}: PageIntroProps) {
  const styles = tones[tone];

  return (
    <section
      aria-labelledby="page-title"
      className={cn("relative overflow-hidden py-20 md:py-28", styles.section)}
    >
      <div
        className={cn(
          "shell",
          aside && "grid items-center gap-12 lg:grid-cols-12 lg:gap-16",
        )}
      >
        <div className={cn(aside ? "lg:col-span-7" : "max-w-3xl")}>
          <p
            className={cn(
              "flex items-center gap-3.5 text-[10px] font-medium uppercase tracking-[0.22em]",
              styles.label,
            )}
          >
            <span
              className={cn("h-px w-6", styles.line)}
              aria-hidden="true"
            />
            {eyebrow}
          </p>

          <h1
            id="page-title"
            className={cn(
              "mt-6 max-w-[13ch] font-display text-[clamp(3rem,6.4vw,5.6rem)] font-normal leading-[0.95] tracking-[-0.04em] [&_em]:font-light [&_em]:italic",
              styles.title,
            )}
          >
            {title}
          </h1>

          {description && (
            <div
              className={cn(
                "mt-6 max-w-[48ch] text-[15.5px] font-light leading-[1.75]",
                styles.description,
              )}
            >
              {description}
            </div>
          )}

          {children && <div className="mt-8">{children}</div>}
        </div>

        {aside && <div className="lg:col-span-5">{aside}</div>}
      </div>
    </section>
  );
}
