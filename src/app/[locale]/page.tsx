"use client";

import Image from "next/image";
import { motion, Variants } from "framer-motion";
import me from "@/assets/me.png";
import { Navbar, Button, MusicPlayer, Sketch, SketchCanvas, StoryDot, StoryDotStart } from "@/components";
import { BentoSection } from "@/sections/BentoSection";
import { FooterSection } from "@/sections/FooterSection";
import { useTranslations } from "next-intl";

const widgetVariants: Variants = {
  hidden: { opacity: 0, scale: 0.9, y: 20 },
  visible: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: {
      duration: 0.8,
      ease: [0.16, 1, 0.3, 1] as const,
      delay: 0.4,
    },
  },
};

export default function Home() {
  const t = useTranslations("Home");
  // The last word and the full stop share a nowrap span, so the dot never wraps alone
  const [, title, lastWord] = t("title").match(/^(.*\s)(\S+?)\.?$/)!;

  return (
    <main id="main-scroll" className="h-screen overflow-y-auto scroll-auto scrollbar-thumb-white/20 scrollbar-thin">
      <Navbar />
      <div id="home" className="relative border-[16px] border-surface-canvas rounded-3xl sm:rounded-4xl w-full h-screen overflow-hidden">
        <video
          src="/assets/red_nebula2.mp4"
          autoPlay
          loop
          muted
          playsInline
          className="-z-3 absolute w-full h-full object-cover object-top"
        />
        <Image
          src={me}
          alt="myself"
          priority
          className="bottom-0 left-1/2 -z-1 absolute blur-[.5px] w-[90%] sm:w-[80%] object-cover -translate-x-1/2 mix-blend-darken"
        />

        {/* UI Components */}
        <motion.div
          initial="hidden"
          animate="visible"
          variants={widgetVariants}
          className="right-0 bottom-0 absolute flex flex-col justify-end gap-2"
        >
          {/* music player */}
          {/* <MusicPlayer /> */}
        </motion.div>

        <div className="-z-2 absolute bg-surface-canvas/10 w-full h-full" />
        <SketchCanvas />
        <div className="z-10 relative flex flex-col justify-end items-start gap-4 sm:gap-8 p-6 sm:p-12 px-6 sm:px-12 md:px-16 lg:px-24 w-full lg:w-1/2 xl:w-2/5 h-full">
          <Sketch delay={0.5} radius={4} label="h1">
            <h1 className="drop-shadow-lg max-w-4xl font-medium text-fg-primary text-3xl sm:text-4xl md:text-5xl text-start leading-tight tracking-tight">
              {title}
              <span className="whitespace-nowrap">
                {lastWord}
                <StoryDotStart />
              </span>
            </h1>
          </Sketch>
          <Sketch delay={0.7} radius={4} label="p">
            <p className="font-abeezee font-regular text-fg-secondary text-sm sm:text-base leading-relaxed">
              {t("description")}
            </p>
          </Sketch>
          <div className="flex flex-wrap gap-4">
            <Sketch delay={0.9} radius={12} label="button" className="flex">
              <a href="#projects">
                <Button size="lg">{t("viewProjects")}</Button>
              </a>
            </Sketch>
            <Sketch delay={1} radius={12} label="button" className="flex">
              <a href="#contact">
                <Button variant="secondary" size="lg">
                  {t("getInTouch")}
                </Button>
              </a>
            </Sketch>
          </div>
        </div>
      </div>
      <StoryDot />
      <BentoSection />
      <FooterSection />
    </main>
  );
}
