"use client";

import React from "react";
import { useTranslations } from "next-intl";
import { motion } from "framer-motion";
import { Link } from "@/i18n/routing";
import { ProjectHoverCard, type InfoItem } from "@/components";

// Decorative floating video cards scattered over the list (reference: event schedule layout)
const FLOATING = [
  { src: "/assets/croft-mockup.mp4", className: "top-[6%] right-[28%] w-40 md:w-56", delay: 0 },
  { src: "/assets/depth/preview.mp4", className: "top-[38%] right-[4%] w-36 md:w-48", delay: 1.2 },
  { src: "/assets/ifsolve/preview.mp4", className: "bottom-[2%] right-[20%] w-40 md:w-60", delay: 2.4 },
];

export const BentoSection = () => {
  const t = useTranslations("Bento");
  const tf = useTranslations("Footer");

  // Same items/previews as the footer list
  const ti = useTranslations("IfSolve");
  const tg = useTranslations("Geowellex");

  const PROJECTS: InfoItem[] = [
    { name: "SMP Web", meta: "26", href: "/smp-web", thumbnail: "/assets/smp/revised.png", roles: [tf("projectRoles.uxResearch"), tf("projectRoles.usability")], description: tf("projectDesc.smp"), result: t("results.smp") },
    { name: "Depth Track", meta: "25", href: "/depth-track", thumbnail: "/assets/depth/preview.mp4", roles: [tf("projectRoles.uxUiDesign"), tf("projectRoles.frontend")], description: tf("projectDesc.depth"), result: t("results.depth") },
    { name: "Croft", meta: "24", href: "/croft", thumbnail: "/assets/croft-mockup.mp4", roles: [tf("projectRoles.productDesign"), tf("projectRoles.designSystem")], description: tf("projectDesc.croft"), result: t("results.croft") },
  ];

  const OTHER = [
    { href: "/ifsolve", title: ti("title"), text: ti("text") },
    { href: "/geowellex", title: tg("title"), text: tg("text") },
  ];

  return (
    <section id="projects" className="flex flex-col bg-surface-canvas p-6 md:p-8 md:px-16 lg:px-24 py-4 lg:pt-24 min-h-screen">
      <div className="flex md:flex-row flex-col flex-shrink-0 justify-between md:items-baseline gap-4 mb-8">
        <h2 className="font-bold text-fg-primary text-4xl md:text-5xl lg:text-6xl tracking-tight">
          {t("title")}
        </h2>
        <p className="max-w-md text-fg-tertiary text-sm md:text-base md:text-right">
          {t("subtitle")}
        </p>
      </div>

      <div className="relative flex-1">
        <ul className="relative z-10 flex flex-col border-line-default border-t">
          {PROJECTS.map((item) => (
            <ProjectHoverCard key={item.href} item={item} size="lg" />
          ))}
        </ul>

        {FLOATING.map((card) => (
          <motion.div
            key={card.src}
            aria-hidden
            animate={{ y: [0, -12, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: card.delay }}
            className={`hidden md:block absolute z-20 pointer-events-none shadow-2xl rounded-lg overflow-hidden aspect-[3/4] ${card.className}`}
          >
            <video src={card.src} autoPlay muted loop playsInline className="w-full h-full object-cover" />
          </motion.div>
        ))}
      </div>

      <div className="mt-16">
        <h3 className="mb-6 font-bold text-fg-primary text-2xl md:text-3xl tracking-tight">{t("otherTitle")}</h3>
        <ul className="gap-8 grid md:grid-cols-2">
          {OTHER.map((o) => (
            <li key={o.href} className="space-y-2">
              <Link href={o.href} className="font-medium text-fg-primary hover:text-rose-400 text-lg underline underline-offset-4">{o.title}</Link>
              <p className="text-fg-tertiary text-sm md:text-base leading-relaxed">{o.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};
