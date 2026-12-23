"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { useReducedMotion } from "framer-motion";

const SIZE = 14;
const GRAVITY = 2600; // px/s²
const RESTITUTION = 0.3; // share of the fall height that each rebound recovers

type Point = { x: number; y: number };

/** Ballistic flight from a to b, peaking `lift` px above the higher of the two. With lift 0 it is a free fall. */
const flight = (a: Point, b: Point, lift: number) => {
  const apex = Math.min(a.y, b.y) - lift;
  const up = Math.sqrt((2 * (a.y - apex)) / GRAVITY);
  const duration = up + Math.sqrt((2 * (b.y - apex)) / GRAVITY);
  return {
    duration,
    drop: b.y - apex,
    at: (t: number): Point => ({
      x: a.x + (b.x - a.x) * (duration ? t / duration : 1),
      y: apex + (GRAVITY / 2) * (t - up) ** 2,
    }),
  };
};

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

/**
 * Ball that drops from the hero title and bounces along every [data-dot-word], in DOM order.
 * Scroll only decides which word it should be on; the flight itself runs in real time.
 */
export const StoryDot = () => {
  const reduce = useReducedMotion();
  const dot = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = dot.current;
    const scroller = document.getElementById("main-scroll");
    const start = document.querySelector<HTMLElement>("[data-dot-start]");
    if (reduce || !el || !scroller || !start) return;
    const words = [...document.querySelectorAll<HTMLElement>("[data-dot-word]")];

    // Page coordinates, read live so font loading and resizes need no cache invalidation
    const points = (): Point[] => {
      const top = scroller.scrollTop;
      const s = start.getBoundingClientRect();
      const x = s.left + s.width / 2;
      return [
        { x, y: s.top + s.height / 2 + top },
        ...words.map((w, i) => {
          const r = w.getClientRects()[0];
          return {
            // The first landing is right below the full stop, so the ball falls straight down
            x: i === 0 ? Math.min(Math.max(x, r.left), r.right) : r.left + r.width / 2,
            y: r.top + r.height * 0.1 - SIZE / 2 + top,
          };
        }),
      ];
    };

    let at = 0; // 0 = hero full stop, n = nth word
    let target = 0;
    let leg: { to: number; lift: number } | null = null;
    let time = 0;
    let frame = 0;
    let last = 0;

    const launch = (pts: Point[]) => {
      // Far behind after a jump in the page: go straight there instead of visiting every word
      const to = Math.abs(target - at) > 2 ? target : at + Math.sign(target - at);
      const distance = Math.hypot(pts[to].x - pts[at].x, pts[to].y - pts[at].y);
      leg = { to, lift: at === 0 && to === 1 ? 0 : Math.min(Math.max(distance * 0.2, 50), 180) };
    };

    const draw = (pts: Point[]) => {
      const path = leg && flight(pts[at], pts[leg.to], leg.lift);
      const p = path ? path.at(time) : pts[at];
      const small = start.offsetWidth / SIZE;
      const done = path ? time / path.duration : 0;
      const size = at === 0 ? small + (1 - small) * done : leg?.to === 0 ? 1 - (1 - small) * done : 1;
      const home = at === 0 && !leg;
      start.style.opacity = home ? "" : "0";
      el.style.opacity = home ? "0" : "1";
      el.style.transform = `translate(${p.x - SIZE / 2}px, ${p.y - scroller.scrollTop - SIZE / 2}px) scale(${size})`;
    };

    const tick = (now: number) => {
      const pts = points();
      time += (now - last) / 1000;
      last = now;
      while (leg) {
        const { duration, drop } = flight(pts[at], pts[leg.to], leg.lift);
        if (time < duration) break;
        time -= duration;
        at = leg.to;
        leg = null;
        words.slice(0, at).forEach((w) => (w.dataset.hit = ""));
        if (at !== target) launch(pts);
        else if (at > 0 && drop * RESTITUTION > 2) leg = { to: at, lift: Math.min(drop * RESTITUTION, 70) };
      }
      draw(pts);
      frame = leg ? requestAnimationFrame(tick) : 0;
    };

    const follow = () => {
      const pts = points();
      const vh = scroller.clientHeight;
      // Scroll offset that calls the ball to each point: when it enters the lower part of the screen.
      const stops = pts.map((p, i) => (i === 0 ? 0 : p.y - vh * 0.8));
      // Order is hero, section title, then problem and result of each case. The result waits until halfway
      // to the next case, so both get the same time to be read, but never so late that it sits near the top of the screen.
      for (let i = 3; i < stops.length; i += 2) {
        const caseScroll = i + 1 < stops.length ? stops[i + 1] - stops[i - 1] : stops[i - 1] - stops[i - 3];
        stops[i] = Math.min(stops[i - 1] + caseScroll / 2, pts[i].y - vh * 0.28);
      }
      target = Math.max(0, stops.filter((s) => s <= scroller.scrollTop).length - 1);
      if (!leg && at !== target) {
        launch(pts);
        time = 0;
        last = performance.now();
        frame = requestAnimationFrame(tick);
      }
      draw(pts);
    };

    follow();
    scroller.addEventListener("scroll", follow, { passive: true });
    window.addEventListener("resize", follow);
    return () => {
      cancelAnimationFrame(frame);
      scroller.removeEventListener("scroll", follow);
      window.removeEventListener("resize", follow);
      start.style.opacity = "";
    };
  }, [reduce]);

  return (
    <div
      ref={dot}
      aria-hidden
      style={{ width: SIZE, height: SIZE, opacity: 0 }}
      className="top-0 left-0 z-30 fixed bg-action-brand rounded-full pointer-events-none"
    />
  );
};
