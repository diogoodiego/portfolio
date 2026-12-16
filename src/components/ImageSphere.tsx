"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";

export type SphereTile = string | { src: string; contain: true };

type Placed = { left: number; top: number; scale: number; depth: number };

// Static Fibonacci sphere seen in perspective: positions in % of the stage, depth 0 = front, 1 = back
function place(n: number, turn: number): Placed[] {
  const f = 3; // camera distance in sphere radii
  return Array.from({ length: n }, (_, i) => {
    const y = 1 - ((i + 0.5) / n) * 2;
    const r = Math.sqrt(1 - y * y);
    const a = i * Math.PI * (3 - Math.sqrt(5)) + turn;
    let x = Math.cos(a) * r;
    let yy = y;
    // Cap z so no image comes closer than the center card, and push the ones hidden behind it outward
    const z = Math.min(Math.sin(a) * r, 0.5);
    const d = Math.hypot(x, yy);
    if (d < 0.72) {
      x = (x / (d || 1)) * 0.72;
      yy = (yy / (d || 1)) * 0.72;
    }
    const p = f / (f - z);
    return { left: 50 + x * 38 * p, top: 50 + yy * 34 * p, scale: p, depth: (1 - z) / 2 };
  });
}

const srcOf = (tile: SphereTile) => (typeof tile === "string" ? tile : tile.src);
// Screenshots keep their header (top); videos stay centered in the frame
const fitOf = (tile: SphereTile) =>
  typeof tile !== "string" ? "object-contain p-3" : tile.endsWith(".mp4") ? "object-cover object-center" : "object-cover object-top";

export const SphereMedia = ({ tile, sizes }: { tile: SphereTile; sizes: string }) =>
  srcOf(tile).endsWith(".mp4") ? (
    <video src={srcOf(tile)} autoPlay muted loop playsInline className={`absolute inset-0 w-full h-full ${fitOf(tile)}`} />
  ) : (
    <Image src={srcOf(tile)} alt="" fill sizes={sizes} className={fitOf(tile)} />
  );

interface ImageSphereProps {
  tiles: SphereTile[];
  /** Rotation of the sphere, so each case gets a different arrangement */
  turn?: number;
  /** The large card in front, at the center */
  children: React.ReactNode;
  className?: string;
}

/**
 * The center card sits in front; the other images sit on a sphere behind it, smaller,
 * dimmer and blurred with depth. Nothing moves after the cards spread out from the center.
 */
export const ImageSphere = ({ tiles, turn = 0, children, className = "" }: ImageSphereProps) => {
  // Repeats images when a case has few, so the sphere is as dense as the reference
  const count = Math.max(tiles.length, 14);
  const placed = place(count, turn);

  return (
    <div className={`relative aspect-[5/4] ${className}`}>
      {placed.map((p, i) => {
        const tile = tiles[i % tiles.length];
        return (
          <motion.div
            key={i}
            aria-hidden
            initial={{ left: "50%", top: "50%", opacity: 0, scale: 0.6 }}
            whileInView={{ left: `${p.left}%`, top: `${p.top}%`, opacity: 1 - p.depth * 0.45, scale: p.scale }}
            viewport={{ once: false, amount: 0.3 }}
            transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1], delay: 0.1 + p.depth * 0.25 }}
            style={{ zIndex: Math.round((1 - p.depth) * 100), filter: `blur(${(p.depth * p.depth * 6).toFixed(1)}px)` }}
            className="absolute bg-surface-panel shadow-2xl w-[19%] aspect-[4/3] overflow-hidden -translate-x-1/2 -translate-y-1/2"
          >
            <SphereMedia tile={tile} sizes="(min-width: 1024px) 12vw, 25vw" />
          </motion.div>
        );
      })}
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: false, amount: 0.3 }}
        transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
        className="top-1/2 left-1/2 z-[200] absolute w-[62%] -translate-x-1/2 -translate-y-1/2"
      >
        {children}
      </motion.div>
    </div>
  );
};
