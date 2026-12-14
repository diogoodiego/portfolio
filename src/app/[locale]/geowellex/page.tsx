"use client";

import Image from "next/image";
import { Navbar } from "@/components";
import { useTranslations } from "next-intl";

const SHOTS = [
  "/assets/geox-education/FireShot Capture 001 - Geowellex Education - [www.geowellex.com].png",
  "/assets/geox-education/FireShot Capture 003 - Geowellex Education - [www.geowellex.com].png",
  "/assets/geox-education/FireShot Capture 004 - Geowellex Education - [www.geowellex.com].png"
];

export default function GeowellexCaseStudy() {
  const t = useTranslations("Geowellex");

  return (
    <main className="relative bg-surface-canvas selection:bg-rose-500 min-h-screen font-sans text-fg-secondary selection:text-fg-primary">
      <Navbar />

      {/* Main Article Content Container */}
      <article className="space-y-12 mx-auto px-6 pt-28 pb-20 max-w-6xl">
        {/* Article Header */}
        <header className="space-y-6">
          <div className="font-semibold text-rose-500 text-xs sm:text-sm tracking-wider">
            {t("meta")}
          </div>

          <h1 className="font-bold text-fg-primary text-4xl sm:text-5xl md:text-6xl leading-tight tracking-tight">
            {t("title")}
          </h1>

        </header>

        <p className="text-fg-secondary text-base sm:text-lg leading-relaxed">{t("text")}</p>

        {SHOTS.map((src) => (
          <div key={src} className="bg-surface-panel border border-line-subtle rounded-2xl overflow-hidden">
            <Image src={encodeURI(src)} alt={t("title")} width={1920} height={1080} className="w-full h-auto" />
          </div>
        ))}
      </article>
    </main>
  );
}
