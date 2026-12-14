"use client";

import React, { useState, useRef } from "react";
import { Link } from "@/i18n/routing";
import { motion, AnimatePresence } from "framer-motion";
import { createPortal } from "react-dom";

export interface InfoItem {
  name: string;
  meta: string;
  href?: string;
  thumbnail?: string;
  description?: string;
  roles?: string[];
  result?: string;
}

export const ProjectHoverCard = ({ item, size = "sm" }: { item: InfoItem; size?: "sm" | "lg" }) => {
  const lg = size === "lg";
  const [isHovered, setIsHovered] = useState(false);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent) => {
    setMousePos({ x: e.clientX, y: e.clientY });
  };

  const itemContent = (
    <>
      <span className="flex flex-col gap-2">
        <span className={`${lg ? "font-medium text-3xl md:text-5xl tracking-tight" : "font-iceberg text-2xl"} text-fg-tertiary group-hover/item:text-fg-primary transition-colors duration-200`}>
          {item.name}
        </span>
        {item.result && <span className="max-w-2xl text-fg-secondary text-sm md:text-base">{item.result}</span>}
      </span>
      <span className={`${lg ? "text-base" : "text-sm"} text-fg-disabled group-hover/item:text-fg-primary text-right italic transition-colors duration-200`}>
        {item.meta.match(/^\d+$/) ? `${item.meta}` : item.meta}
      </span>
    </>
  );

  const hoverCardContent = (
    <AnimatePresence>
      {isHovered && item.thumbnail && (
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 10 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 10 }}
          transition={{ duration: 0.2, ease: "easeOut" }}
          className="z-50 fixed pointer-events-none"
          style={{
            left: mousePos.x + 20,
            top: mousePos.y + 20,
          }}
        >
          <div className="bg-surface-canvas shadow-2xl p-2 rounded-xl w-64 md:w-80 overflow-hidden">
            <div className="relative rounded-lg w-full aspect-video overflow-hidden">
              {item.thumbnail.endsWith(".mp4") ? (
                <video
                  src={item.thumbnail}
                  autoPlay
                  loop
                  muted
                  playsInline
                  className="w-full h-full object-cover"
                />
              ) : (
                <img
                  src={item.thumbnail}
                  alt={item.name}
                  className="w-full h-full object-cover"
                />
              )}
            </div>

            <div className="p-3">
              <h4 className="font-bold text-fg-primary text-sm">{item.name}</h4>
              {item.description && (
                <p className="mt-1 text-fg-tertiary text-xs line-clamp-2">
                  {item.description}
                </p>
              )}
              {item.roles && (
                <div className="flex flex-wrap gap-1 mt-2">
                  {item.roles.map((role, i) => (
                    <span
                      key={i}
                      className="bg-surface-raised px-2 py-0.5 rounded text-[9px] text-fg-secondary"
                    >
                      {role}
                    </span>
                  ))}
                </div>
              )}
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );

  return (
    <>
      <li
        className={`group/item flex justify-between items-center text-xs cursor-pointer ${lg ? "py-8 md:py-10 border-b border-line-default" : ""}`}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        onMouseMove={handleMouseMove}
      >
        {item.href ? (
          <Link href={item.href} className="flex justify-between w-full no-underline">
            {itemContent}
          </Link>
        ) : (
          <div className="flex justify-between w-full">{itemContent}</div>
        )}
      </li>

      {/* Render the hover card inside a portal to avoid z-index and clipping issues */}
      {typeof document !== "undefined"
        ? createPortal(hoverCardContent, document.body)
        : null}
    </>
  );
};
