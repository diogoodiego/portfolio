"use client";

import { Navbar, ImageComparison } from "@/components";
import { useTranslations } from "next-intl";

export default function IFSolveCaseStudy() {
  const t = useTranslations("IfSolve");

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

        {/* Hero Video */}
        <div className="bg-surface-panel shadow-2xl border border-line-subtle rounded-2xl aspect-video overflow-hidden">
          <video
            src="/assets/ifsolve_home.mp4"
            autoPlay
            loop
            muted
            playsInline
            className="w-full h-full object-cover"
          />
        </div>

        <p className="text-fg-secondary text-base sm:text-lg leading-relaxed">{t("text")}</p>

        <ImageComparison
          leftImage="/assets/ifsolve/home_old.webp"
          rightImage="/assets/ifsolve/home.png"
          leftAlt={t("findingsAltNew")}
          rightAlt={t("findingsAltOld")}
        />

        <div className="bg-surface-panel shadow-2xl border border-line-subtle rounded-2xl aspect-video overflow-hidden">
          <video src="/assets/ifsolve/final.mp4" autoPlay loop muted playsInline className="w-full h-full object-cover" />
        </div>
      </article>
    </main>
  );
}
