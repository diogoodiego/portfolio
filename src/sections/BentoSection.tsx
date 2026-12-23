"use client";

import React from "react";
import { useTranslations } from "next-intl";
import { motion } from "framer-motion";
import { Link } from "@/i18n/routing";
import { Button, Media, StoryWord } from "@/components";

type Fact = { label: string; value: string };
type Result = { value: string; label: string };
// Most recent first
const CASES = [
  // shortcut: no banner video exists for SMP Web yet, swap in the .mp4 when it is exported
  { key: "smp", name: "SMP Web", year: "2026", href: "/smp-web", banner: "/assets/smp/revised.png" },
  { key: "depth", name: "Depth Track", year: "2025", href: "/depth-track", banner: "/assets/depth/preview.mp4" },
  { key: "croft", name: "Croft", year: "2024", href: "/croft", banner: "/assets/croft_banner_dark_animated.mp4" },
];

// Opacity only: StoryDot measures the words, so they must not move while they appear
const reveal = (delay = 0) => ({
  initial: { opacity: 0 },
  whileInView: { opacity: 1 },
  viewport: { once: true, amount: 0.3 },
  transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] as const, delay },
});

export const BentoSection = () => {
  const t = useTranslations("Bento");

  return (
    <section id="projects" className="flex flex-col bg-surface-canvas px-6 md:px-16 lg:px-12 py-4 lg:pt-24">
      <div className="flex md:flex-row flex-col flex-shrink-0 justify-between md:items-baseline gap-4 mb-8">
        <h2 className="font-bold text-fg-primary text-4xl md:text-5xl lg:text-6xl tracking-tight">
          {/* First surface the hero dot falls on */}
          <span data-dot-word>{t("title")}</span>
        </h2>
        <p className="max-w-md text-fg-tertiary text-sm md:text-base md:text-right">
          {t("subtitle")}
        </p>
      </div>

      {CASES.map((c) => {
        const facts = t.raw(`cases.${c.key}.facts`) as Fact[];
        const results = t.raw(`cases.${c.key}.results`) as Result[];

        return (
          <article
            key={c.key}
            className="content-center items-start gap-8 grid lg:grid-cols-[minmax(0,1fr)_minmax(0,3fr)_minmax(0,1fr)] py-16 lg:min-h-[85vh]"
          >
            <motion.div {...reveal()} className="flex flex-col gap-4">
              <span className="text-fg-tertiary tabular-nums">{c.year}</span>
              <h3 className="font-bold text-fg-primary text-4xl xl:text-5xl tracking-tight">{c.name}</h3>
              <p className="text-fg-secondary text-lg leading-relaxed">
                {t.rich(`cases.${c.key}.problem`, { k: (chunks) => <StoryWord>{chunks}</StoryWord> })}
              </p>
            </motion.div>

            <motion.div {...reveal(0.1)}>
              <Link href={c.href} aria-label={c.name} className="block relative bg-surface-panel w-full aspect-video overflow-hidden">
                <Media src={c.banner} sizes="(min-width: 1024px) 60vw, 100vw" />
              </Link>
            </motion.div>

            <motion.div {...reveal(0.2)} className="flex flex-col gap-8">
              <div className="flex flex-col gap-4">
                <span className="text-fg-tertiary text-sm">{t("labels.result")}</span>
                {results.map((r, i) => (
                  <div key={r.value} className="flex flex-col gap-1">
                    <span className="font-bold text-fg-primary text-3xl tracking-tight tabular-nums">
                      {i === 0 ? <StoryWord>{r.value}</StoryWord> : r.value}
                    </span>
                    <span className="text-fg-secondary text-sm">{r.label}</span>
                  </div>
                ))}
              </div>
              <dl className="flex flex-col gap-4">
                {facts.map((f) => (
                  <div key={f.label} className="flex flex-col gap-1">
                    <dt className="text-fg-tertiary text-sm">{f.label}</dt>
                    <dd className="text-fg-secondary">{f.value}</dd>
                  </div>
                ))}
              </dl>
              <Link href={c.href} className="self-start">
                <Button size="lg">{t("labels.read")}</Button>
              </Link>
            </motion.div>
          </article>
        );
      })}
    </section>
  );
};
