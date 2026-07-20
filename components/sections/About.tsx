"use client";

import type { SimpleIcon } from "simple-icons";
import {
  siArgo,
  siClaude,
  siDocker,
  siGithubactions,
  siKubernetes,
  siKotlin,
  siMysql,
  siOpenjdk,
  siPostgresql,
  siRabbitmq,
  siRedis,
  siSpringboot,
  siTerraform,
} from "simple-icons";
import { Cloud, Pause, Play } from "lucide-react";
import { useState } from "react";
import { useLanguage } from "@/contexts/LanguageContext";
import { portfolio } from "@/lib/portfolio-data";

type TechnologyIconType = SimpleIcon | "cloud" | "gpt";

const technologyIcons: Record<string, TechnologyIconType> = {
  Kotlin: siKotlin,
  "Spring Boot": siSpringboot,
  Java: siOpenjdk,
  PostgreSQL: siPostgresql,
  MySQL: siMysql,
  Redis: siRedis,
  RabbitMQ: siRabbitmq,
  Docker: siDocker,
  Kubernetes: siKubernetes,
  AWS: "cloud",
  Terraform: siTerraform,
  ArgoCD: siArgo,
  "GitHub Actions": siGithubactions,
  Codex: "gpt",
  "Claude Code": siClaude,
};

const aboutEmphasisClasses = {
  foreground: "font-black text-foreground",
  brand: "font-black text-brand",
} as const;

function TechnologyIcon({ technology }: { technology: string }) {
  const icon = technologyIcons[technology];

  if (icon === "cloud") {
    return <Cloud className="h-7 w-7 stroke-[2.4]" aria-hidden="true" />;
  }

  if (icon === "gpt") {
    return (
      <svg viewBox="0 0 24 24" className="h-7 w-7" role="img" aria-label="GPT icon">
        <circle cx="12" cy="12" r="10" fill="none" stroke="currentColor" strokeWidth="2" />
        <text
          x="12"
          y="14.4"
          fill="currentColor"
          fontSize="6.2"
          fontWeight="900"
          letterSpacing="-0.35"
          textAnchor="middle"
        >
          GPT
        </text>
      </svg>
    );
  }

  if (!icon) {
    return (
      <span className="text-[10px] font-black uppercase" aria-hidden="true">
        {technology.slice(0, 2)}
      </span>
    );
  }

  return (
    <svg viewBox="0 0 24 24" className="h-7 w-7" role="img" aria-label={`${technology} icon`}>
      <path d={icon.path} fill="currentColor" />
    </svg>
  );
}

export function About() {
  const technologyTrack = [...portfolio.technologies, ...portfolio.technologies];
  const [isMarqueePaused, setIsMarqueePaused] = useState(false);
  const { text } = useLanguage();

  return (
    <section id="about" className="overflow-hidden py-16 md:min-h-[46.5rem] md:py-24">
      <div className="mx-auto grid max-w-[90rem] gap-12 px-6 md:grid-cols-2 md:px-12 lg:gap-20 lg:px-20">
        <div className="flex flex-col justify-center">
          <h2 className="section-heading max-w-xl text-foreground">{portfolio.about.title}</h2>
        </div>

        <div className="flex flex-col justify-center gap-6">
          <div className="space-y-7 text-base font-medium leading-relaxed text-muted-foreground lg:text-xl">
            {text.about.paragraphs.map((paragraph) => (
              <p key={paragraph.emphasis}>
                {paragraph.lead}{" "}
                <span className={aboutEmphasisClasses[paragraph.emphasisTone]}>{paragraph.emphasis}</span>
                {paragraph.tail}
              </p>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-40">
        <div className="mx-auto max-w-[90rem] px-6 md:px-12 lg:px-20">
          <div className="mb-8 flex items-center justify-between gap-4">
            <p className="text-[11px] font-medium uppercase tracking-[0.45em] text-muted-foreground/70">
              Technologies
            </p>
            <button
              type="button"
              aria-pressed={isMarqueePaused}
              className="inline-flex min-h-11 items-center gap-2 rounded-full border border-border px-4 text-[10px] font-black uppercase tracking-[0.22em] text-muted-foreground transition-colors duration-200 ease-out hover:border-brand hover:text-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 focus-visible:ring-offset-background motion-reduce:hidden"
              onClick={() => setIsMarqueePaused((paused) => !paused)}
            >
              {isMarqueePaused ? (
                <Play className="h-3.5 w-3.5" aria-hidden="true" />
              ) : (
                <Pause className="h-3.5 w-3.5" aria-hidden="true" />
              )}
              {isMarqueePaused ? "Play" : "Pause"}
            </button>
          </div>
        </div>
        <div className="overflow-hidden">
          <div
            className="animate-tech-marquee flex w-max items-center gap-14 px-6 md:px-12"
            style={{ animationPlayState: isMarqueePaused ? "paused" : "running" }}
          >
            {technologyTrack.map((technology, index) => (
              <span
                key={`${technology}-${index}`}
                aria-hidden={index >= portfolio.technologies.length}
                className="inline-flex min-w-max items-center gap-3 text-sm font-black text-muted-foreground"
              >
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-border bg-background/70 text-foreground shadow-soft">
                  <TechnologyIcon technology={technology} />
                </span>
                {technology}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
