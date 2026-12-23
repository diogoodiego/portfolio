"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { useReducedMotion, useSpring } from "framer-motion";

const SIZE = 14;
const REST = 0.25; // share of each leg the dot stays on the word before leaving
const TOUCH = 0.75; // share of the jump where it first touches the next word; the rest is a small rebound

const arc = (x: number) => 4 * x * (1 - x);

/** The full stop of the hero title. StoryDot leaves from here. */
export const StoryDotStart = () => (
  <>
    <span className="sr-only">.</span>
    <span aria-hidden data-dot-start className="inline-block bg-action-brand ml-[0.06em] rounded-full w-[0.16em] h-[0.16em]" />
  </>
);

/** A word the dot lands on. It keeps the color after the first touch. */
export const StoryWord = ({ children }: { children: ReactNode }) => (
  <span
    data-dot-word
    className="whitespace-nowrap data-hit:text-action-brand motion-reduce:text-action-brand transition-colors duration-500"
  >
    {children}
  </span>
);

/** Scroll-driven dot that leaves the hero title and bounces from one StoryWord to the next, in DOM order. */
export const StoryDot = () => {
  const reduce = useReducedMotion();
  const dot = useRef<HTMLDivElement>(null);
  // Position along the path: 0 = hero full stop, n = nth word
  const progress = useSpring(0, { stiffness: 140, damping: 24 });

  useEffect(() => {
    const el = dot.current;
    const scroller = document.getElementById("main-scroll");
    const start = document.querySelector<HTMLElement>("[data-dot-start]");
    if (reduce || !el || !scroller || !start) return;
    const words = [...document.querySelectorAll<HTMLElement>("[data-dot-word]")];

    // Read live on every update, so font loading and resizes need no cache invalidation
    const points = () => {
      const s = start.getBoundingClientRect();
      return [
        { x: s.left + s.width / 2, y: s.top + s.height / 2 },
        ...words.map((w) => {
          const r = w.getClientRects()[0];
          return { x: r.left + r.width / 2, y: r.top + r.height * 0.05 - SIZE / 2 };
        }),
      ];
    };

    const follow = () => {
      const top = scroller.scrollTop;
      const vh = scroller.clientHeight;
      // Scroll offset at which each point is reached; words side by side still get their own stretch of scroll
      const stops: number[] = [];
      points().forEach((p, i) => stops.push(i === 0 ? 0 : Math.max(stops[i - 1] + vh * 0.2, p.y + top - vh * 0.65)));
      const next = stops.findIndex((s) => s > top);
      progress.set(next === -1 ? stops.length - 1 : next === 0 ? 0 : next - 1 + (top - stops[next - 1]) / (stops[next] - stops[next - 1]));
      draw();
    };

    const draw = () => {
      const pts = points();
      const p = Math.min(Math.max(progress.get(), 0), pts.length - 1);
      const i = Math.min(Math.floor(p), pts.length - 2);
      const t = Math.max(0, (p - i - REST) / (1 - REST));
      const move = Math.min(t / TOUCH, 1);
      const [a, b] = [pts[i], pts[i + 1]];
      const height = Math.min(120, Math.hypot(b.x - a.x, b.y - a.y) * 0.3);
      const lift = t < TOUCH ? arc(move) * height : arc((t - TOUCH) / (1 - TOUCH)) * height * 0.2;
      const x = a.x + (b.x - a.x) * move;
      const y = a.y + (b.y - a.y) * move - lift;
      const from = start.offsetWidth / SIZE;
      const scale = i === 0 ? from + (1 - from) * Math.min(move * 3, 1) : 1;

      const left = i > 0 || t > 0;
      start.style.opacity = left ? "0" : "";
      el.style.opacity = left ? "1" : "0";
      el.style.transform = `translate(${x - SIZE / 2}px, ${y - SIZE / 2}px) scale(${scale})`;
      words.forEach((w, n) => {
        if (n < i || (n === i && t >= TOUCH)) w.dataset.hit = "";
      });
    };

    follow();
    const stop = progress.on("change", draw);
    scroller.addEventListener("scroll", follow, { passive: true });
    window.addEventListener("resize", follow);
    return () => {
      stop();
      scroller.removeEventListener("scroll", follow);
      window.removeEventListener("resize", follow);
      start.style.opacity = "";
    };
  }, [reduce, progress]);

  return (
    <div
      ref={dot}
      aria-hidden
      style={{ width: SIZE, height: SIZE, opacity: 0 }}
      className="top-0 left-0 z-30 fixed bg-action-brand rounded-full pointer-events-none"
    />
  );
};
