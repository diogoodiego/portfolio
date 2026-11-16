"use client";

import React, { useState, useEffect, useRef, useCallback } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import me from "@/assets/me.png";

export interface StoryItem {
  id: number;
  image: string;
  tag: string;
  title: string;
  caption: string;
  timestamp: string;
}

const DEFAULT_STORIES: StoryItem[] = [
  {
    id: 1,
    image: "/assets/Day 1.png",
    tag: "Mobile UI",
    title: "Minimalist App Interface",
    caption: "Crafting fluid mobile experiences with vibrant dark mode accents.",
    timestamp: "2h ago",
  },
  {
    id: 2,
    image: "/assets/Day 2.png",
    tag: "Prototyping",
    title: "Design System & Workflows",
    caption: "Exploring 3D component systems and high-fidelity interactive flows.",
    timestamp: "5h ago",
  },
  {
    id: 3,
    image: "/assets/Day 3.png",
    tag: "Analytics",
    title: "Data Visualization UI",
    caption: "Designing real-time metric dashboards for complex fintech applications.",
    timestamp: "1d ago",
  },
];

interface StoryCardProps {
  stories?: StoryItem[];
  durationPerStory?: number; // duration in ms
  className?: string;
}

export const StoryCard: React.FC<StoryCardProps> = ({
  stories = DEFAULT_STORIES,
  durationPerStory = 5000,
  className = "",
}) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [progress, setProgress] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [isHovering, setIsHovering] = useState(false);
  const [mounted, setMounted] = useState(false);
  const t = useTranslations("StoryCard");

  useEffect(() => {
    setMounted(true);
  }, []);

  const handleMouseMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    setMousePos({ x: e.clientX, y: e.clientY });
  }, []);

  const nextStory = useCallback(() => {
    setProgress(0);
    setCurrentIndex((prevIndex) => (prevIndex + 1) % stories.length);
  }, [stories.length]);

  const prevStory = useCallback(() => {
    setProgress(0);
    setCurrentIndex((prevIndex) => (prevIndex > 0 ? prevIndex - 1 : 0));
  }, []);

  // Handle smooth progress animation loop
  useEffect(() => {
    if (isPaused) return;

    let animationFrameId: number;
    let lastTime: number | null = null;

    const step = (timestamp: number) => {
      if (lastTime !== null) {
        const delta = timestamp - lastTime;
        setProgress((prev) => {
          const next = prev + (delta / durationPerStory) * 100;
          if (next >= 100) {
            return 100;
          }
          return next;
        });
      }
      lastTime = timestamp;
      animationFrameId = requestAnimationFrame(step);
    };

    animationFrameId = requestAnimationFrame(step);

    return () => cancelAnimationFrame(animationFrameId);
  }, [currentIndex, isPaused, durationPerStory]);

  // Advance story when progress reaches 100%
  useEffect(() => {
    if (progress >= 100) {
      nextStory();
    }
  }, [progress, nextStory]);

  const handleCardClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const clickX = e.clientX - rect.left;
    const width = rect.width;

    if (clickX < width * 0.3) {
      prevStory();
    } else {
      nextStory();
    }
  };

  const activeStory = stories[currentIndex];

  return (
    <>
      <div
        onClick={handleCardClick}
        onMouseDown={() => setIsPaused(true)}
        onMouseUp={() => setIsPaused(false)}
        onMouseEnter={() => setIsHovering(true)}
        onMouseLeave={() => {
          setIsPaused(false);
          setIsHovering(false);
        }}
        onMouseMove={handleMouseMove}
        onTouchStart={() => setIsPaused(true)}
        onTouchEnd={() => setIsPaused(false)}
        className={`group relative flex min-h-[300px] h-full w-full select-none flex-col justify-between overflow-hidden rounded-lg bg-surface-panel shadow-xl transition-all duration-300 hover:border-line-focus cursor-pointer ${className}`}
      >
      {/* Background Image with Framer Motion crossfade */}
      <AnimatePresence mode="popLayout">
        <motion.div
          key={activeStory.id}
          initial={{ opacity: 0, scale: 1.05 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          transition={{ duration: 0.3, ease: "easeInOut" }}
          className="absolute inset-0 w-full h-full"
        >
          <Image
            src={activeStory.image}
            alt={activeStory.title}
            fill
            className="object-center object-cover"
            sizes="(max-width: 768px) 100vw, 400px"
            priority
          />
        </motion.div>
      </AnimatePresence>


      {/* Top Header: Title + Progress Bars with Gradient Background */}
      <div className="z-10 flex flex-col gap-2 p-4 bg-gradient-to-b from-black/80 via-black/40 to-transparent pointer-events-none pb-8">
        {/* Title */}
        <h3 className="text-fg-primary font-medium text-sm drop-shadow-md">
          {t('uiChallengeTitle')}
        </h3>
        
        {/* Progress Bars */}
        <div className="flex gap-1.5 w-full pointer-events-auto">
          {stories.map((story, index) => {
            let barWidth = "0%";
            if (index < currentIndex) {
              barWidth = "100%";
            } else if (index === currentIndex) {
              barWidth = `${progress}%`;
            }

            return (
              <button
                key={story.id}
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setCurrentIndex(index);
                  setProgress(0);
                }}
                className="flex-1 bg-fg-disabled hover:bg-fg-disabled backdrop-blur-sm rounded-full h-1 overflow-hidden transition-colors cursor-pointer"
              >
                <div
                  className="bg-gradient-to-r from-white/90 to-white rounded-full h-full transition-all duration-75 ease-linear"
                  style={{ width: barWidth }}
                />
              </button>
            );
          })}
        </div>
      </div>

      {/* Explicit Navigation Controls */}
      <div className="right-0 left-0 z-20 absolute inset-y-0 flex justify-between items-center opacity-0 group-hover:opacity-100 px-3 transition-opacity duration-200 pointer-events-none">
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            prevStory();
          }}
          className="flex justify-center items-center bg-surface-canvas/60 hover:bg-surface-panel/90 shadow-lg backdrop-blur-md border border-line-default rounded-full w-8 h-8 font-bold text-fg-primary active:scale-95 transition-transform cursor-pointer pointer-events-auto"
          aria-label="Previous story"
        >
          <ChevronLeft className="stroke-[2.5] w-4 h-4" />
        </button>
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            nextStory();
          }}
          className="flex justify-center items-center bg-surface-canvas/60 hover:bg-surface-panel/90 shadow-lg backdrop-blur-md border border-line-default rounded-full w-8 h-8 font-bold text-fg-primary active:scale-95 transition-transform cursor-pointer pointer-events-auto"
          aria-label="Next story"
        >
          <ChevronRight className="stroke-[2.5] w-4 h-4" />
        </button>
      </div>
    </div>

    {/* Tooltip Portal */}
    {mounted &&
      createPortal(
        <AnimatePresence>
          {isHovering && (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.15 }}
              className="fixed z-[9999] pointer-events-none w-64 bg-surface-canvas/90 backdrop-blur-md border border-line-default rounded-lg p-3 shadow-2xl"
              style={{
                left: mousePos.x + 16,
                top: mousePos.y + 16,
              }}
            >
              <p className="text-fg-secondary text-xs leading-relaxed">
                {t('uiChallengeCaption')}
              </p>
            </motion.div>
          )}
        </AnimatePresence>,
        document.body
      )}
    </>
  );
};

