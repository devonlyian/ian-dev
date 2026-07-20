"use client";

import { useLanguage } from "@/contexts/LanguageContext";
import type { ProjectSlug } from "@/lib/portfolio-data";

type LocalizedProjectCopyProps = {
  slug: ProjectSlug;
  fallback: string;
  className?: string;
  kind: "tagline" | "description";
};

type ProjectHighlightsProps = {
  slug: ProjectSlug;
  highlights: readonly string[];
};

function parseHighlight(highlight: string) {
  const match = highlight.match(/^\*\*(.+?)\*\*:\s*(.+)$/);

  if (!match) {
    return { label: "", body: highlight };
  }

  return { label: match[1], body: match[2] };
}

export function LocalizedProjectCopy({ slug, fallback, className, kind }: LocalizedProjectCopyProps) {
  const { text } = useLanguage();
  const localized = kind === "tagline" ? text.projects.taglines[slug] : text.projects.descriptions[slug];

  return <>{className ? <span className={className}>{localized ?? fallback}</span> : localized ?? fallback}</>;
}

export function ProjectHighlights({ slug, highlights }: ProjectHighlightsProps) {
  const { text } = useLanguage();
  const localizedHighlights = text.projects.highlights[slug] ?? highlights;

  return (
    <ol className="border-t border-border">
      {localizedHighlights.map((highlight) => {
        const parsed = parseHighlight(highlight);

        return (
          <li key={highlight} className="grid gap-3 border-b border-border py-6 md:grid-cols-[0.34fr_1fr] md:gap-8 md:py-8">
            {parsed.label ? (
              <p className="text-sm font-black uppercase tracking-widest text-brand">{parsed.label}</p>
            ) : null}
            <p className="text-lg font-medium leading-relaxed text-muted-foreground">{parsed.body}</p>
          </li>
        );
      })}
    </ol>
  );
}
