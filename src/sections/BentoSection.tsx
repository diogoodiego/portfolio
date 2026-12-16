"use client";

import React from "react";
import { useTranslations } from "next-intl";
import { motion } from "framer-motion";
import { Link } from "@/i18n/routing";
import { Button, ImageSphere, SphereMedia, type SphereTile } from "@/components";

type Fact = { label: string; value: string };
type Result = { value: string; label: string };
// Most recent first: each chapter is one case with its own bento of images
const CASES: { key: string; name: string; year: string; href: string; banner: string; turn: number; tiles: SphereTile[] }[] = [
  {
    key: "smp",
    name: "SMP Web",
    year: "2026",
    href: "/smp-web",
    // shortcut: no banner video exists for SMP Web yet, swap in the .mp4 when it is exported
    banner: "/assets/smp/revised.png",
    turn: 0.4,
    tiles: [
      "/assets/smp/steps.png",
      "/assets/smp/problem.png",
      "/assets/smp/progress-block.png",
      "/assets/smp/version-a.png",
      "/assets/smp/version-b.png",
      "/assets/smp/donut-vs-bars.png",
      "/assets/smp/profiles.png",
      "/assets/smp/before-after.png",
      "/assets/smp/pipeline.png",
    ],
  },
  {
    key: "depth",
    name: "Depth Track",
    year: "2025",
    href: "/depth-track",
    banner: "/assets/depth/preview.mp4",
    turn: 1.6,
    tiles: [
      "/assets/depth/stratvision-scale.jpg",
      "/assets/depth/legend.png",
      "/assets/depth/protipo2.png",
      "/assets/depth/old_track.png",
      "/assets/depth/prototipo1.png",
      "/assets/depth/final.mp4",
      "/assets/depth/old_version.png",
      "/assets/depth/stratvision-range.jpg",
    ],
  },
  {
    key: "croft",
    name: "Croft",
    year: "2024",
    href: "/croft",
    banner: "/assets/croft_banner_dark_animated.mp4",
    turn: 2.8,
    tiles: [
      { src: "/assets/croft/Typography.png", contain: true },
      "/assets/croft/Spacing.png",
      "/assets/croft/Radius.png",
      "/assets/croft/Colors.png",
      "/assets/croft/old_automud.png",
      "/assets/croft/Elevation.png",
      "/assets/croft/old_gold.jpg",
      "/assets/croft/new_gold.jpg",
    ],
  },
];

const reveal = (delay = 0) => ({
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: false, amount: 0.4 },
  transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] as const, delay },
});

export const BentoSection = () => {
  const t = useTranslations("Bento");

  return (
    <section id="projects" className="flex flex-col bg-surface-canvas p-6 md:p-8 md:px-16 lg:px-24 py-4 lg:pt-24">
      <div className="flex md:flex-row flex-col flex-shrink-0 justify-between md:items-baseline gap-4 mb-8">
        <h2 className="font-bold text-fg-primary text-4xl md:text-5xl lg:text-6xl tracking-tight">
          {t("title")}
        </h2>
        <p className="max-w-md text-fg-tertiary text-sm md:text-base md:text-right">
          {t("subtitle")}
        </p>
      </div>

      {CASES.map((c) => {
        const facts = t.raw(`cases.${c.key}.facts`) as Fact[];
        const results = t.raw(`cases.${c.key}.results`) as Result[];

        return (
          <article key={c.key} className="flex flex-col py-16 lg:py-20 min-h-screen overflow-x-clip">
            <motion.header {...reveal()} className="flex justify-center items-baseline gap-3 md:gap-4">
              <h3 className="font-bold text-fg-primary text-5xl md:text-7xl tracking-tight">{c.name}</h3>
              <span className="text-fg-tertiary text-lg md:text-2xl tabular-nums">{c.year}</span>
            </motion.header>

            <div className="flex-1 items-center gap-10 lg:gap-8 grid lg:grid-cols-[minmax(0,1fr)_minmax(0,2.8fr)_minmax(0,1fr)] mt-6">
              <motion.div {...reveal(0.15)} className="z-10 relative flex flex-col gap-8 order-2 lg:order-none">
                <div className="flex flex-col gap-2">
                  <span className="text-fg-tertiary text-sm">{t("labels.problem")}</span>
                  <p className="text-fg-primary text-lg leading-snug">{t(`cases.${c.key}.problem`)}</p>
                </div>
                <dl className="flex flex-col gap-4">
                  {facts.map((f) => (
                    <div key={f.label} className="flex flex-col gap-1">
                      <dt className="text-fg-tertiary text-sm">{f.label}</dt>
                      <dd className="text-fg-secondary">{f.value}</dd>
                    </div>
                  ))}
                </dl>
              </motion.div>

              <div className="flex flex-col items-center gap-6 order-1 lg:order-none">
              <ImageSphere tiles={c.tiles} turn={c.turn} className="w-full">
                <Link href={c.href} aria-label={c.name} className="block relative bg-surface-panel shadow-2xl w-full aspect-video overflow-hidden">
                  <SphereMedia tile={c.banner} sizes="(min-width: 1024px) 30vw, 60vw" />
                </Link>
              </ImageSphere>
              <motion.div {...reveal(0.5)}>
                <Link href={c.href}>
                  <Button size="lg">{t("labels.read")}</Button>
                </Link>
              </motion.div>
              </div>

              <motion.div {...reveal(0.3)} className="z-10 relative flex flex-col gap-8 order-3 lg:order-none lg:text-right">
                <div className="flex flex-col gap-6">
                  <span className="-mb-4 text-fg-tertiary text-sm">{t("labels.result")}</span>
                  {results.map((r) => (
                    <div key={r.value} className="flex flex-col gap-1">
                      <span className="font-bold text-fg-primary text-3xl md:text-4xl tracking-tight tabular-nums">{r.value}</span>
                      <span className="text-fg-secondary text-sm">{r.label}</span>
                    </div>
                  ))}
                </div>
              </motion.div>
            </div>
          </article>
        );
      })}
    </section>
  );
};
