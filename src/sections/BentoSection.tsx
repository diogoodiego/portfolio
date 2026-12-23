"use client";

import React, { useEffect, useRef } from "react";
import { useTranslations } from "next-intl";
import { motion, useInView, useReducedMotion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Link } from "@/i18n/routing";
import { Button, Media, Sketch } from "@/components";

gsap.registerPlugin(ScrollTrigger);

type Fact = { label: string; value: string };
type Result = { value: string; label: string };
type Case = { key: string; name: string; year: string; href: string; banner: string };
// Most recent first
const CASES: Case[] = [
  // shortcut: no banner video exists for SMP Web yet, swap in the .mp4 when it is exported
  { key: "smp", name: "SMP Web", year: "2026", href: "/smp-web", banner: "/assets/smp/revised.png" },
  { key: "depth", name: "Depth Track", year: "2025", href: "/depth-track", banner: "/assets/depth/preview.mp4" },
  { key: "croft", name: "Croft", year: "2024", href: "/croft", banner: "/assets/croft_banner_dark_animated.mp4" },
];

const COLUMNS = "grid lg:grid-cols-[minmax(0,1fr)_20rem] xl:grid-cols-[minmax(0,1fr)_24rem]";

/** Grid line that draws itself once */
const Line = ({ play, vertical = false, delay = 0, className = "" }: { play: boolean; vertical?: boolean; delay?: number; className?: string }) => {
  const reduce = useReducedMotion();
  const axis = vertical ? "scaleY" : "scaleX";
  return (
    <motion.span
      aria-hidden
      initial={{ [axis]: 0 }}
      animate={(play || !!reduce) && { [axis]: 1 }}
      transition={{ duration: reduce ? 0 : 1, delay, ease: [0.65, 0, 0.35, 1] }}
      className={`absolute bg-line-default pointer-events-none ${vertical ? "inset-y-0 w-px origin-top" : "inset-x-0 h-px origin-left"} ${className}`}
    />
  );
};

/** Scrubs the elements as if the page were a curved surface: small and tilted at the edges, full size in the middle. */
const curve = (trigger: Element, targets: Element[], edge: gsap.TweenVars, origin: string) => {
  // Times are shares of the trip across the screen; the stagger gives each element its own starting point
  const stagger = 0.02;
  gsap
    .timeline({ scrollTrigger: { trigger, scroller: document.getElementById("main-scroll"), start: "top bottom", end: "bottom top", scrub: 0.5 } })
    .fromTo(
      targets,
      { ...edge, rotationX: -(edge.rotationX ?? 0), transformOrigin: `${origin} 0%` },
      { scale: 1, scaleX: 1, rotationX: 0, duration: 0.36, ease: "sine.out", stagger },
      0,
    )
    .set(targets, { transformOrigin: `${origin} 100%` }, 0.5)
    .to(targets, { ...edge, duration: 0.3, ease: "power2.in", stagger }, 0.58)
    .set({}, {}, 1);
};

const CaseRow = ({ c, last }: { c: Case; last: boolean }) => {
  const t = useTranslations("Bento");
  const root = useRef<HTMLElement>(null);
  // Once: the grid is drawn on the first visit and never again
  const play = useInView(root, { once: true, margin: "0px 0px -25% 0px" });
  const facts = t.raw(`cases.${c.key}.facts`) as Fact[];
  const results = t.raw(`cases.${c.key}.results`) as Result[];

  useEffect(() => {
    const mm = gsap.matchMedia(root);
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const q = gsap.utils.selector(root);
      const [lines, media, text] = ["lines", "media", "text"].map((name) => q(`[data-${name}]`)[0]);
      curve(root.current!, [lines], { scaleX: 0.8 }, "50%");
      // Both columns shrink towards the line between them
      curve(media, [media.firstElementChild!], { scale: 0.6, rotationX: 24, transformPerspective: 1200 }, "100%");
      curve(text, [...text.children], { scale: 0.6, rotationX: 24, transformPerspective: 1200 }, "0%");
    });
    return () => mm.revert();
  }, []);

  return (
    <article ref={root} className="relative lg:min-h-screen overflow-x-clip">
      <Line play={play} className="top-0" />
      {last && <Line play={play} delay={0.2} className="bottom-0" />}

      <div className="relative mx-3 md:mx-8 lg:mx-12 lg:min-h-screen">
        <div data-lines className={`absolute inset-0 pointer-events-none ${COLUMNS}`}>
          <div className="relative">
            <Line vertical play={play} delay={0.2} className="left-0" />
          </div>
          <div className="hidden lg:block relative">
            <Line vertical play={play} delay={0.35} className="left-0" />
          </div>
          <Line vertical play={play} delay={0.5} className="right-0" />
        </div>

        <div className={`items-center lg:min-h-screen ${COLUMNS}`}>
          <div data-media className="p-4 lg:p-8 pt-12">
            <div>
              <Sketch play={play} delay={0.5} label="video">
                <Link href={c.href} aria-label={c.name} className="block relative bg-surface-panel w-full aspect-video overflow-hidden">
                  <Media src={c.banner} sizes="(min-width: 1024px) 70vw, 100vw" />
                </Link>
              </Sketch>
            </div>
          </div>

          <div data-text className="flex flex-col gap-6 p-4 lg:p-8 pb-12">
            <div>
              <Sketch play={play} delay={0.7} label="h3">
                <span className="text-fg-tertiary tabular-nums">{c.year}</span>
                <h3 className="font-bold text-fg-primary text-4xl xl:text-5xl tracking-tight">{c.name}</h3>
              </Sketch>
            </div>
            <div>
              <Sketch play={play} delay={0.8} label="p">
                <p className="text-fg-secondary text-lg leading-snug">{t(`cases.${c.key}.problem`)}</p>
              </Sketch>
            </div>
            {results.map((r, i) => (
              <div key={r.value}>
                <Sketch play={play} delay={0.9 + i * 0.1} label="result">
                  <span className="block font-bold text-fg-primary text-3xl tracking-tight tabular-nums">{r.value}</span>
                  <span className="text-fg-secondary text-sm">{r.label}</span>
                </Sketch>
              </div>
            ))}
            <div>
              <Sketch play={play} delay={1.1} label="dl">
                <dl className="flex flex-col gap-2 text-sm">
                  {facts.map((f) => (
                    <div key={f.label} className="gap-4 grid grid-cols-[5.5rem_minmax(0,1fr)]">
                      <dt className="text-fg-tertiary">{f.label}</dt>
                      <dd className="text-fg-secondary">{f.value}</dd>
                    </div>
                  ))}
                </dl>
              </Sketch>
            </div>
            <div>
              <Sketch play={play} delay={1.2} radius={12} label="button" className="w-fit">
                <Link href={c.href}>
                  <Button size="lg">{t("labels.read")}</Button>
                </Link>
              </Sketch>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
};

export const BentoSection = () => {
  const t = useTranslations("Bento");

  return (
    <section id="projects" className="bg-surface-canvas pt-4 lg:pt-24">
      <div className="flex md:flex-row flex-col justify-between md:items-baseline gap-4 mb-12 px-6 md:px-16 lg:px-12">
        <h2 className="font-bold text-fg-primary text-4xl md:text-5xl lg:text-6xl tracking-tight">
          {t("title")}
        </h2>
        <p className="max-w-md text-fg-tertiary text-sm md:text-base md:text-right">
          {t("subtitle")}
        </p>
      </div>

      {CASES.map((c, i) => (
        <CaseRow key={c.key} c={c} last={i === CASES.length - 1} />
      ))}
    </section>
  );
};
