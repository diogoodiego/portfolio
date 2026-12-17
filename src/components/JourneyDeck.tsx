"use client";

import React, { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight, ArrowUpRight, Copy, X } from "lucide-react";
import { toast } from "sonner";
import { useTranslations } from "next-intl";
import { Button } from "./Button";
import { SphereMedia } from "./ImageSphere";

interface Slide {
  period: string;
  title: string;
  text: string;
  stats?: { value: string; label: string }[];
  media?: string;
}

/**
 * Full-screen slide deck that tells the journey; arrow keys move, Escape closes.
 * Render it inside <AnimatePresence> only while open, so it mounts on the client and starts at slide 1.
 */
export const JourneyDeck = ({ onClose }: { onClose: () => void }) => {
  const t = useTranslations("Deck");
  const tf = useTranslations("Footer");
  const slides = t.raw("slides") as Slide[];
  const [index, setIndex] = useState(0);
  const [dir, setDir] = useState(1);
  const dialog = useRef<HTMLDivElement>(null);

  const go = (step: number) => {
    const next = index + step;
    if (next < 0 || next >= slides.length) return;
    setDir(step);
    setIndex(next);
  };

  useEffect(() => {
    dialog.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  const slide = slides[index];

  // Portal: the footer cards are transformed, which would trap a fixed overlay inside them
  return createPortal(
    <motion.div
      ref={dialog}
      role="dialog"
      aria-modal="true"
      aria-label={t("label")}
      tabIndex={-1}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
      className="z-[1000] fixed inset-0 flex flex-col bg-surface-canvas p-6 lg:p-12 outline-none"
    >
      <div className="flex justify-between items-center gap-4">
        <span className="text-fg-tertiary text-sm tabular-nums">
          {index + 1} / {slides.length}
        </span>
        <Button variant="ghost" size="sm" onClick={onClose} aria-label={t("close")}>
          <X className="w-5 h-5" />
        </Button>
      </div>

      <div className="relative flex flex-1 items-center min-h-0 overflow-hidden">
        <AnimatePresence mode="wait" custom={dir}>
          <motion.section
            key={index}
            custom={dir}
            initial={{ opacity: 0, x: dir * 40 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: dir * -40 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className={`grid gap-10 lg:gap-16 items-center mx-auto w-full max-w-6xl ${slide.media ? "lg:grid-cols-2" : ""}`}
          >
            <div className="flex flex-col gap-6">
              <span className="text-fg-tertiary text-lg italic">{slide.period}</span>
              <h2 className="font-medium text-fg-primary text-4xl md:text-6xl leading-tight">{slide.title}</h2>
              <p className="max-w-2xl text-fg-secondary text-lg md:text-xl leading-relaxed">{slide.text}</p>
              {slide.stats && (
                <dl className="flex flex-wrap gap-x-12 gap-y-6 mt-2">
                  {slide.stats.map((s) => (
                    <div key={s.value} className="flex flex-col gap-1 max-w-56">
                      <dt className="font-medium text-fg-primary text-3xl">{s.value}</dt>
                      <dd className="text-fg-tertiary text-sm leading-snug">{s.label}</dd>
                    </div>
                  ))}
                </dl>
              )}
              {/* The last slide is the contact slide: same actions as the footer */}
              {index === slides.length - 1 && (
                <div className="flex flex-wrap gap-3 mt-2">
                  <Button
                    size="lg"
                    rightIcon={<Copy className="w-5 h-5" />}
                    onClick={() => {
                      navigator.clipboard.writeText("diogo.sam.nascimento@gmail.com");
                      toast.success(tf("emailCopied"), { className: "!bg-green-900 !border-green-800 !text-green-100" });
                    }}
                  >
                    {tf("copyEmail")}
                  </Button>
                  <a href="https://www.linkedin.com/in/diogo-santos-nascimento/" target="_blank" rel="noopener noreferrer">
                    <Button variant="secondary" size="lg" rightIcon={<ArrowUpRight className="w-5 h-5" />}>
                      LinkedIn
                    </Button>
                  </a>
                </div>
              )}
            </div>
            {slide.media && (
              <div className="hidden lg:block relative bg-surface-panel shadow-2xl w-full aspect-video overflow-hidden">
                <SphereMedia tile={slide.media} sizes="45vw" />
              </div>
            )}
          </motion.section>
        </AnimatePresence>
      </div>

      <div className="flex justify-between items-center gap-6">
        <div className="flex flex-1 gap-1.5 max-w-md">
          {slides.map((_, i) => (
            <span
              key={i}
              className={`h-1 flex-1 rounded-full transition-colors duration-300 ${i <= index ? "bg-fg-primary" : "bg-line-default"}`}
            />
          ))}
        </div>
        <div className="flex gap-2">
          <Button variant="secondary" onClick={() => go(-1)} disabled={index === 0} aria-label={t("prev")}>
            <ArrowLeft className="w-5 h-5" />
          </Button>
          <Button variant="secondary" onClick={() => go(1)} disabled={index === slides.length - 1} aria-label={t("next")}>
            <ArrowRight className="w-5 h-5" />
          </Button>
        </div>
      </div>
    </motion.div>,
    document.body,
  );
};
