"use client";

import Link from "next/link";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { useLanguage } from "@/contexts/LanguageContext";
import { portfolio } from "@/lib/portfolio-data";

gsap.registerPlugin(useGSAP);

export function Hero() {
  const container = useRef<HTMLElement>(null);
  const { text } = useLanguage();

  useGSAP(
    () => {
      const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

      if (reducedMotion.matches) {
        return;
      }

      const timeline = gsap.timeline({ defaults: { ease: "power3.out" } });

      timeline
        .from(".hero-visual", { autoAlpha: 0, scale: 1.025, duration: 0.6 })
        .from(".hero-word", { autoAlpha: 0, yPercent: 70, duration: 0.7, ease: "power4.out" }, 0.12)
        .from(".hero-kicker, .hero-headline", { autoAlpha: 0, y: 18, duration: 0.45, stagger: 0.06 }, 0.44)
        .from(".hero-copy", { autoAlpha: 0, y: 16, duration: 0.42 }, 0.58)
        .from(".hero-actions, .hero-meta, .hero-scroll", { autoAlpha: 0, y: 10, duration: 0.35, stagger: 0.05 }, 0.78);

      const stopMotion = () => {
        if (reducedMotion.matches) {
          timeline.kill();
          gsap.set(
            ".hero-visual, .hero-word, .hero-kicker, .hero-headline, .hero-copy, .hero-actions, .hero-meta, .hero-scroll",
            { clearProps: "opacity,visibility,transform" },
          );
        }
      };

      reducedMotion.addEventListener("change", stopMotion);

      return () => {
        reducedMotion.removeEventListener("change", stopMotion);
        timeline.kill();
      };
    },
    { scope: container },
  );

  return (
    <section
      id="hero"
      ref={container}
      className="relative flex min-h-[100dvh] flex-col justify-end overflow-hidden bg-background px-6 pb-8 pt-24 md:px-12 md:pb-4 md:pt-[7.55rem] lg:px-[5.4rem]"
    >
      <div className="pointer-events-none absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-background to-transparent" />

      <div className="pointer-events-none absolute left-1/2 top-[22%] h-[34vh] min-h-64 w-[150vw] -translate-x-1/2 overflow-hidden opacity-75 [mask-image:linear-gradient(to_bottom,transparent_0%,black_14%,black_78%,transparent_100%)] md:top-[23%] md:h-[39vh]">
        <div
          className="hero-visual absolute inset-0 bg-[url('/hero-hands.png')] bg-cover bg-center blur-[6px] saturate-125 dark:bg-[url('/hero-hands-dark.png')]"
          aria-hidden="true"
        />
      </div>

      <div className="relative flex flex-1 items-center">
        <div className="w-full overflow-hidden py-8 md:py-0">
          <p className="hero-name hero-word whitespace-nowrap text-left uppercase text-foreground">
            {portfolio.hero.intro}
          </p>
        </div>
      </div>

      <div className="relative grid gap-10 md:grid-cols-2 md:items-end md:pb-2">
        <div>
          <p className="hero-kicker mb-16 flex items-center gap-3 text-[11px] font-black uppercase tracking-[0.32em] text-brand">
            <span className="h-1.5 w-1.5 rounded-full bg-brand" />
            {portfolio.hero.kicker}
          </p>
          <h1 className="hero-headline hero-subline max-w-[12ch] text-foreground">{portfolio.hero.headline}</h1>
          <div className="hero-scroll mt-14 hidden items-center gap-4 text-[11px] font-black uppercase tracking-[0.32em] text-muted-foreground md:flex">
            <ArrowDown className="h-4 w-4" aria-hidden="true" />
            Scroll
          </div>
        </div>

        <div className="md:pb-4">
          <p className="hero-copy max-w-xl text-lg font-medium leading-relaxed text-muted-foreground md:text-xl">
            {text.hero.body}
          </p>
          <div className="hero-actions mt-8 flex flex-wrap gap-3">
            <Link
              href="#projects"
              className="inline-flex items-center gap-2 rounded-full bg-foreground px-5 py-3 text-sm font-black text-background transition-transform duration-200 ease-out hover:-translate-y-0.5 active:scale-[0.98] md:px-6"
              data-cursor="link"
            >
              {portfolio.hero.primaryCta}
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              href="#contact"
              className="inline-flex items-center gap-2 rounded-full border-2 border-border px-5 py-3 text-sm font-black text-foreground transition-[color,border-color,transform] duration-200 ease-out hover:border-brand hover:text-brand active:scale-[0.98] md:px-6"
              data-cursor="link"
            >
              {portfolio.hero.secondaryCta}
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
          <div className="hero-meta mt-10 flex flex-wrap gap-8 text-[11px] font-black uppercase tracking-[0.28em] text-muted-foreground">
            <a href={`mailto:${portfolio.owner.email}`} className="hover:text-foreground" data-cursor="link">
              Email ↗
            </a>
            <a href={portfolio.owner.github} className="hover:text-foreground" data-cursor="link">
              GitHub ↗
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
