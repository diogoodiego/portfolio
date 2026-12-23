"use client";

import { useLayoutEffect, useRef, useState, type ReactNode } from "react";
import { motion, useReducedMotion } from "framer-motion";

const draw = [0.65, 0, 0.35, 1] as const;
const corners = ["-top-[3px] -left-[3px]", "-top-[3px] -right-[3px]", "-bottom-[3px] -left-[3px]", "-bottom-[3px] -right-[3px]"];

type SketchProps = {
  children: ReactNode;
  delay?: number;
  radius?: number;
  pill?: boolean;
  label?: string;
  className?: string;
  /** Set to false to hold the drawing until the element is on screen */
  play?: boolean;
  /** Divides every delay and duration */
  speed?: number;
};

/** Draws an outlined wireframe of the element, like a prototype being sketched, then reveals the real content. */
export function Sketch({ children, delay = 0, radius = 0, pill = false, label, className = "", play = true, speed = 1 }: SketchProps) {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const [r, setR] = useState(radius);

  // SVG clamps rx/ry independently (ellipse), so pills need the real height
  useLayoutEffect(() => {
    if (pill && ref.current) setR(ref.current.offsetHeight / 2);
  }, [pill]);

  if (reduce) return <div className={className}>{children}</div>;

  return (
    <div ref={ref} className={`relative ${className}`}>
      <motion.div
        initial={{ opacity: 0, filter: "blur(6px)" }}
        animate={play && { opacity: 1, filter: "blur(0px)" }}
        transition={{ delay: (delay + 1) / speed, duration: 0.6 / speed, ease: "easeOut" }}
      >
        {children}
      </motion.div>

      <motion.div
        aria-hidden
        className="absolute inset-0 text-fg-tertiary pointer-events-none"
        initial={{ opacity: 1 }}
        animate={play && { opacity: 0 }}
        transition={{ delay: (delay + 1.5) / speed, duration: 0.5 / speed }}
      >
        <svg className="absolute inset-0 w-full h-full overflow-visible">
          <motion.rect
            width="100%"
            height="100%"
            rx={r}
            ry={r}
            fill="none"
            stroke="currentColor"
            strokeWidth={1}
            initial={{ pathLength: 0 }}
            animate={play && { pathLength: 1 }}
            transition={{ delay: delay / speed, duration: 0.8 / speed, ease: draw }}
          />
        </svg>
        {corners.map((pos, i) => (
          <motion.span
            key={pos}
            className={`absolute ${pos} bg-surface-canvas border border-current w-[7px] h-[7px]`}
            initial={{ scale: 0 }}
            animate={play && { scale: 1 }}
            transition={{ delay: (delay + 0.6 + i * 0.04) / speed, duration: 0.2 / speed }}
          />
        ))}
        {label && (
          <motion.span
            className="-top-6 left-0 absolute text-[11px] text-fg-tertiary whitespace-nowrap"
            initial={{ opacity: 0, y: 4 }}
            animate={play && { opacity: 1, y: 0 }}
            transition={{ delay: (delay + 0.3) / speed, duration: 0.3 / speed }}
          >
            {label}
          </motion.span>
        )}
      </motion.div>
    </div>
  );
}

const grid =
  "linear-gradient(rgba(255,255,255,.05) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.05) 1px, transparent 1px)";

/** Blank canvas with an image placeholder (X) that covers media until the wireframe is done. */
export function SketchCanvas({ hideAt = 2.4 }: { hideAt?: number }) {
  const reduce = useReducedMotion();
  if (reduce) return null;

  return (
    <motion.div
      aria-hidden
      className="z-0 absolute inset-0 bg-surface-canvas text-fg-disabled pointer-events-none"
      style={{ backgroundImage: grid, backgroundSize: "32px 32px" }}
      initial={{ opacity: 1 }}
      animate={{ opacity: 0 }}
      transition={{ delay: hideAt, duration: 0.8, ease: "easeOut" }}
    >
      <svg className="w-full h-full">
        {[
          { x1: "0", y1: "0", x2: "100%", y2: "100%" },
          { x1: "100%", y1: "0", x2: "0", y2: "100%" },
        ].map((l, i) => (
          <motion.line
            key={i}
            {...l}
            stroke="currentColor"
            strokeWidth={1}
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ delay: 0.1 + i * 0.15, duration: 1, ease: draw }}
          />
        ))}
      </svg>
    </motion.div>
  );
}
