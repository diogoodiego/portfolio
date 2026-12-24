"use client";

import React, { useEffect, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import { motion, useReducedMotion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Link } from "@/i18n/routing";
import { Button, Media, Sketch } from "@/components";

gsap.registerPlugin(ScrollTrigger);

type Fact = { label: string; value: string };
type Result = { value: string; label: string };
type Case = { key: string; name: string; year: string; href: string; banner: string; position?: string };
// Most recent first
const CASES: Case[] = [
  // shortcut: the Depth Track video is almost square, so position keeps its legend inside the 16:9 crop; drop it when a 16:9 export exists
  // shortcut: no banner video exists for SMP Web yet, swap in the .mp4 when it is exported
  { key: "smp", name: "SMP Web", year: "2026", href: "/smp-web", banner: "/assets/smp/revised.png" },
  { key: "depth", name: "Depth Track", year: "2025", href: "/depth-track", banner: "/assets/depth/preview.mp4", position: "50% 70%" },
  { key: "croft", name: "Croft", year: "2024", href: "/croft", banner: "/assets/croft_banner_dark_animated.mp4" },
];

// A 21:9 row split 16:5 leaves exactly a 16:9 area for the media, so it touches the grid lines on every side
const COLUMNS = "grid xl:grid-cols-[minmax(0,16fr)_minmax(0,5fr)]";

// The cases draw faster than the hero: at this speed the whole drawing, from the first line to the button, takes 0.8s
const SPEED = 2.75;

/** Grid line that draws itself once. It sits over the media, in a solid color so it shows on dark and on bright images. */
const Line = ({ play, vertical = false, delay = 0, className = "" }: { play: boolean; vertical?: boolean; delay?: number; className?: string }) => {
  const reduce = useReducedMotion();
  const axis = vertical ? "scaleY" : "scaleX";
  return (
    <motion.span
      aria-hidden
      initial={{ [axis]: 0 }}
      animate={(play || !!reduce) && { [axis]: 1 }}
      transition={{ duration: reduce ? 0 : 1 / SPEED, delay: delay / SPEED, ease: [0.65, 0, 0.35, 1] }}
      className={`z-10 absolute bg-[color-mix(in_srgb,var(--text-primary)_30%,var(--surface-canvas))] pointer-events-none ${vertical ? "inset-y-0 w-px origin-top" : "inset-x-0 h-px origin-left"} ${className}`}
    />
  );
};

/**
 * Scrubs a case as if the page were a curved surface: small at the edges of the screen, full size in the middle.
 * Media, text and vertical lines scale as one block, so the media never leaves the lines.
 */
const curve = (trigger: Element, block: Element, texts: Element[]) => {
  // Times are shares of the trip across the screen
  gsap
    .timeline({ scrollTrigger: { trigger, scroller: document.getElementById("main-scroll"), start: "top bottom", end: "bottom top", scrub: 0.5, invalidateOnRefresh: true } })
    // Anchored to the edge nearest the middle of the screen, which stays on its horizontal line
    .fromTo(block, { scale: 0.6, transformOrigin: "50% 0%" }, { scale: 1, duration: 0.36, ease: "sine.out" }, 0)
    // On the way in, each text also grows from its own starting point
    .fromTo(texts, { scale: 0.7, transformOrigin: "0% 50%" }, { scale: 1, duration: 0.28, ease: "sine.out", stagger: 0.02 }, 0.04)
    .set(block, { transformOrigin: "50% 100%" }, 0.5)
    .to(block, { scale: 0.6, duration: 0.42, ease: "sine.in" }, 0.58);
};

const CaseRow = ({ c, last }: { c: Case; last: boolean }) => {
  const t = useTranslations("Bento");
  const root = useRef<HTMLElement>(null);
  const [play, setPlay] = useState(false);
  const tags = t.raw(`cases.${c.key}.tags`) as string[];
  const facts = t.raw(`cases.${c.key}.facts`) as Fact[];
  const results = t.raw(`cases.${c.key}.results`) as Result[];

  useEffect(() => {
    // Once: the grid is drawn on the first visit and never again, starting with the case already on screen so the drawing is seen
    const draw = ScrollTrigger.create({ trigger: root.current, scroller: document.getElementById("main-scroll"), start: "top 85%", once: true, onEnter: () => setPlay(true) });
    const mm = gsap.matchMedia(root);
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const q = gsap.utils.selector(root);
      curve(root.current!, q("[data-block]")[0], q("[data-text] > *"));
    });
    return () => {
      draw.kill();
      mm.revert();
    };
  }, []);

  return (
    <article ref={root} className="isolate relative overflow-x-clip">
      <Line play={play} className="top-0" />
      {/* The top line of the next case closes this one */}
      {last && <Line play={play} delay={0.2} className="bottom-0" />}

      <div data-block className="relative mx-3 md:mx-8 lg:mx-12">
        <div className={`absolute inset-0 pointer-events-none ${COLUMNS}`}>
          <div className="relative">
            <Line vertical play={play} delay={0.2} className="left-0" />
          </div>
          <div className="hidden xl:block relative">
            <Line vertical play={play} delay={0.35} className="left-0" />
          </div>
          <Line vertical play={play} delay={0.5} className="right-0" />
        </div>

        <div className={`items-center xl:aspect-[21/9] ${COLUMNS}`}>
          <Sketch play={play} speed={SPEED} delay={0} label="video">
            <Link
              href={c.href}
              aria-label={c.name}
              className="block relative bg-surface-panel w-full aspect-video overflow-hidden"
            >
              <Media src={c.banner} position={c.position} sizes="(min-width: 1280px) 72vw, 100vw" />
              {/* Stacked layout: closes the media above the text */}
              <Line play={play} delay={0.2} className="xl:hidden bottom-0" />
            </Link>
          </Sketch>

          <div data-text className="flex flex-col gap-5 min-[112rem]:gap-6 p-4 md:p-6 min-[112rem]:p-8">
            <div>
              <Sketch play={play} speed={SPEED} delay={0.1} label="h3">
                <span className="text-fg-tertiary tabular-nums">{c.year}</span>
                <h3 className="font-bold text-fg-primary text-4xl min-[112rem]:text-5xl tracking-tight">{c.name}</h3>
                <ul className="flex flex-wrap gap-1.5 mt-3">
                  {tags.map((tag) => (
                    <li key={tag} className="bg-surface-raised px-2 py-0.5 rounded text-fg-secondary text-xs">{tag}</li>
                  ))}
                </ul>
              </Sketch>
            </div>
            <div>
              <Sketch play={play} speed={SPEED} delay={0.2} label="p">
                <p className="text-fg-secondary text-lg xl:text-base min-[112rem]:text-lg leading-snug">{t(`cases.${c.key}.description`)}</p>
              </Sketch>
            </div>
            {results.map((r, i) => (
              <div key={r.value}>
                <Sketch play={play} speed={SPEED} delay={0.3 + i * 0.1} label="result">
                  <p className="text-fg-secondary text-sm">
                    <strong className="block font-bold text-fg-primary text-3xl xl:text-2xl min-[112rem]:text-3xl tracking-tight tabular-nums">{r.value}</strong>{" "}
                    {r.label}
                  </p>
                </Sketch>
              </div>
            ))}
            {/* The narrow desktop column has no room for the facts; the case page has them */}
            <div className="xl:hidden min-[94rem]:block">
              <Sketch play={play} speed={SPEED} delay={0.5} label="dl">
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
              <Sketch play={play} speed={SPEED} delay={0.6} radius={12} label="button" className="w-fit">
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
