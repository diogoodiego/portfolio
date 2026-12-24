"use client";

import React, { useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useInView } from "framer-motion";
import { useTranslations } from "next-intl";
import side from "../assets/side.png";
import { Button } from "./Button";
import { JourneyDeck } from "./JourneyDeck";

interface JourneyItem {
  period: string;
  title: string;
  text: string;
}

const SWIPE_DISTANCE = 100;
const VISIBLE = 3;
// Top card slides and tilts like a half-swipe, then springs back, until the user first drags.
const swipeHint = { x: { delay: 0.5, duration: 1.1, ease: "easeInOut", repeat: Infinity, repeatDelay: 2.5 }, rotate: { delay: 0.5, duration: 1.1, ease: "easeInOut", repeat: Infinity, repeatDelay: 2.5 } } as const;

export const JourneyStack = () => {
  const t = useTranslations("Journey");
  const tf = useTranslations("Footer");
  const td = useTranslations("Deck");
  const [deckOpen, setDeckOpen] = useState(false);
  const items = t.raw("items") as JourneyItem[];
  // The first card is the "about me" card; its text lives in Footer.aboutMeText.
  const cards = items.map((item, i) => (i === 0 ? { ...item, text: tf("aboutMeText") } : item));
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.6 });
  const [touched, setTouched] = useState(false);
  const [order, setOrder] = useState(() => cards.map((_, i) => i));

  const sendToBack = () => setOrder(([first, ...rest]) => [...rest, first]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: false, amount: 0.3 }}
      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
      className="flex flex-col items-center gap-4 w-full max-w-sm lg:max-w-none lg:w-[clamp(280px,25%,380px)] self-center lg:self-start shrink-0"
    >
      <div ref={ref} className="relative w-full aspect-[9/16]">
        {order.map((cardIdx, pos) => {
          const card = cards[cardIdx];
          const isTop = pos === 0;
          const hinting = isTop && !touched && inView;
          return (
            <motion.article
              key={cardIdx}
              drag={isTop ? "x" : false}
              dragSnapToOrigin
              dragElastic={0.6}
              onDragStart={() => setTouched(true)}
              onDragEnd={(_, info) => {
                if (Math.abs(info.offset.x) > SWIPE_DISTANCE) sendToBack();
              }}
              animate={{
                scale: 1 - pos * 0.04,
                rotate: isTop ? (hinting ? [0, 7, 0] : 0) : (pos % 2 ? 1 : -1) * (2 + pos * 1.5),
                x: hinting ? [0, 50, 0] : pos * 6,
                y: pos * -6,
                opacity: pos < VISIBLE ? 1 : 0,
              }}
              transition={{
                type: "spring",
                stiffness: 300,
                damping: 28,
                // Nudge the top card until the user first drags, to hint it is draggable.
                ...(hinting && swipeHint),
              }}
              style={{ zIndex: cards.length - pos }}
              whileTap={isTop ? { cursor: "grabbing" } : undefined}
              className={`absolute inset-0 flex flex-col gap-4 p-4 border border-white/10 rounded-xl shadow-2xl select-none overflow-hidden ${cardIdx === 0 ? "bg-gradient-to-b from-[#a3060e] to-[#CB1019] justify-end p-8" : "bg-surface-panel"} ${isTop ? "cursor-grab touch-pan-y" : "pointer-events-none"}`}
            >
              {cardIdx === 0 ? (
                <>
                  <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-white/10 via-transparent to-stone-950/20 mix-blend-overlay pointer-events-none" />
                  <div className="top-[45%] left-1/2 absolute font-black text-[240px] text-fg-primary/10 rotate-6 -translate-x-1/2 -translate-y-1/2 pointer-events-none">DIO</div>
                  <Image src={side} alt="" draggable={false} className="bottom-[7%] left-0 z-1 absolute opacity-20 blur-lg w-full scale-x-[-1] pointer-events-none" />
                  <Image src={side} alt="Diogo" draggable={false} className="bottom-[7%] left-0 z-2 absolute w-full [mask-image:linear-gradient(black_50%,transparent_90%)] scale-x-[-1] pointer-events-none" />
                  <div className="z-3 absolute inset-0 bg-gradient-to-b from-60% from-orange-700/0 to-red-700 pointer-events-none" />
                  <div className="flex-1" />
                </>
              ) : (
                <div className="flex flex-1 justify-center items-center bg-surface-canvas rounded-lg min-h-0 overflow-hidden">
                  {/* shortcut: placeholder until real photos are added per card */}
                  <span className="font-black text-fg-disabled text-6xl">{card.period.slice(0, 4)}</span>
                </div>
              )}
              <div className="z-10 relative flex flex-col gap-1">
                <span className={`text-fg-tertiary text-sm italic ${cardIdx === 0 ? "hidden" : ""}`}>{card.period}</span>
                <h3 className={`font-medium text-fg-primary text-lg leading-snug ${cardIdx === 0 ? "hidden" : ""}`}>{card.title}</h3>
                <p className={`text-fg-secondary leading-snug ${cardIdx === 0 ? "text-xs 2xl:text-sm" : "text-sm"}`}>{card.text}</p>
              </div>
            </motion.article>
          );
        })}
      </div>
      <Button variant="secondary" size="lg" fullWidth onClick={() => setDeckOpen(true)}>
        {td("open")}
      </Button>
      <AnimatePresence>{deckOpen && <JourneyDeck onClose={() => setDeckOpen(false)} />}</AnimatePresence>
    </motion.div>
  );
};
