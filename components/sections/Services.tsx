"use client";

import { useLanguage } from "@/contexts/LanguageContext";
import { services } from "@/lib/portfolio-data";

const serviceSpans = [
  "md:col-span-7",
  "md:col-span-5",
  "md:col-span-5",
  "md:col-span-7",
] as const;

export function Services() {
  const { text } = useLanguage();

  return (
    <section id="services" className="px-6 py-16 md:px-12 md:py-[6.45rem] lg:px-[5.4rem]">
      <div className="mx-auto max-w-[90rem]">
        <h2 className="section-heading mb-20 max-w-xl text-foreground">
          How I can help you build.
        </h2>

        <div className="grid border-l border-t border-border md:grid-cols-12">
          {services.map((service, index) => (
            <article
              key={service.title}
              className={`${serviceSpans[index]} flex min-h-[24rem] flex-col justify-between border-b border-r border-border p-8 md:min-h-[28rem] md:p-10 lg:p-12 ${
                index === 0 || index === services.length - 1 ? "bg-card/30" : "bg-background"
              }`}
            >
              <div>
                <span className="font-serif text-sm italic tabular-nums text-muted-foreground/55">
                  {(index + 1).toString().padStart(2, "0")}
                </span>
                <h3 className="mt-12 max-w-[12ch] text-3xl font-black uppercase leading-[0.94] tracking-[-0.045em] text-foreground md:text-4xl lg:text-5xl">
                  {service.title}
                </h3>
                <p className="mt-8 max-w-xl text-lg font-medium leading-relaxed text-muted-foreground">
                  {text.services[service.title] ?? service.description}
                </p>
              </div>

              <ul className="mt-12 flex flex-wrap items-center text-[11px] font-bold uppercase tracking-[0.16em] text-muted-foreground">
                {service.stack.map((item, stackIndex) => (
                  <li key={item} className="flex items-center">
                    {stackIndex > 0 ? (
                      <span className="mx-2 text-brand" aria-hidden="true">
                        ·
                      </span>
                    ) : null}
                    {item}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
