"use client";

import React, { useState } from "react";
import Image from "next/image";
import { Navbar, FloatingTOC } from "@/components";
import { useTranslations } from "next-intl";

type TableData = { head: string[]; rows: string[][] };
type Item = { b: string; t: string };

const P = ({ children }: { children: React.ReactNode }) => (
  <p className="text-fg-secondary text-base sm:text-lg leading-relaxed">{children}</p>
);

const H2 = ({ children }: { children: React.ReactNode }) => (
  <h2 className="font-bold text-fg-primary text-2xl sm:text-3xl tracking-tight">{children}</h2>
);

const Ul = ({ items }: { items: (Item | string)[] }) => (
  <ul className="space-y-3 pl-6 text-fg-secondary text-base sm:text-lg marker:text-rose-500 leading-relaxed list-disc">
    {items.map((it, i) =>
      typeof it === "string" ? <li key={i}>{it}</li> : <li key={i}><strong className="text-fg-primary">{it.b}</strong> {it.t}</li>
    )}
  </ul>
);

const Table = ({ data }: { data: TableData }) => (
  <div className="mt-2 mb-4 border border-line-default rounded-md overflow-x-auto">
    <table className="w-full text-sm sm:text-base text-left">
      <thead className="bg-surface-panel/60 text-fg-primary">
        <tr>
          {data.head.map((h, i) => (
            <th key={i} className="px-4 py-3 font-semibold">{h}</th>
          ))}
        </tr>
      </thead>
      <tbody className="divide-y divide-line-default text-fg-secondary">
        {data.rows.map((row) => (
          <tr key={row[0]}>
            {row.map((cell, i) => (
              <td key={i} className={`px-4 py-3 align-top ${i === 0 ? "text-fg-tertiary" : ""}`}>{cell}</td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  </div>
);

const Video = ({ src }: { src: string }) => (
  <div className="relative flex justify-center items-center bg-surface-panel/40 mt-6 border border-line-default rounded-md aspect-video overflow-hidden">
    <video src={src} autoPlay loop muted playsInline className="w-full h-full object-fit" />
  </div>
);

const SECTIONS = ["context", "appeared", "problem", "constraint", "prototype", "solution", "code", "result", "after", "limits", "takeaways"] as const;

export default function DepthTrackCaseStudy() {
  const t = useTranslations("DepthTrack");
  const [expandedImage, setExpandedImage] = useState<string | null>(null);
  const tocItems = SECTIONS.map((id) => ({ id, title: t(`toc.${id}`) }));

  const shot = (src: string, alt: string, className = "") => (
    <div
      className="bg-surface-panel/40 mt-6 border border-line-default rounded-md overflow-hidden hover:scale-[1.02] transition-transform cursor-pointer"
      onClick={() => setExpandedImage(src)}
    >
      <Image src={src} alt={alt} width={1200} height={675} className={`w-full h-auto ${className}`} />
    </div>
  );

  return (
    <main className="relative bg-surface-canvas selection:bg-rose-500 min-h-screen font-sans text-fg-secondary selection:text-fg-primary">
      <Navbar />
      <FloatingTOC items={tocItems} />

      <article className="space-y-12 mx-auto px-6 pt-28 pb-20 max-w-6xl">
        <header className="space-y-6">
          <div className="font-semibold text-rose-500 text-xs sm:text-sm tracking-wider">{t("meta")}</div>
          <h1 className="font-bold text-fg-primary text-4xl sm:text-5xl md:text-6xl leading-tight tracking-tight">{t("title")}</h1>
          <h2 className="font-semibold text-fg-primary text-lg">{t("summaryTitle")}</h2>
          <Table data={t.raw("summary") as TableData} />
          <P>{t("intro")}</P>
        </header>

        <section id="context" className="space-y-4">
          <H2>{t("toc.context")}</H2>
          <P>{t("context1")}</P>
          {shot("/assets/depth/old_version.png", "Dashboard completo")}
        </section>

        <section id="appeared" className="space-y-4">
          <H2>{t("toc.appeared")}</H2>
          <P>{t("appeared1")}</P>
          <P>{t("appeared2")}</P>
        </section>

        <section id="problem" className="space-y-4">
          <H2>{t("toc.problem")}</H2>
          <Ul items={t.raw("problemList") as Item[]} />
          {shot("/assets/depth/old_track.png", "Componente antigo", "object-contain aspect-video")}
        </section>

        <section id="constraint" className="space-y-4">
          <H2>{t("toc.constraint")}</H2>
          <P>{t("constraint1")}</P>
        </section>

        <section id="prototype" className="space-y-4">
          <H2>{t("toc.prototype")}</H2>
          <P>{t("prototype1")}</P>
          {shot("/assets/depth/prototipo1.png", "Protótipo inicial no Figma", "object-contain aspect-video")}
          <P>{t("prototype2")}</P>
          {shot("/assets/depth/legend.png", "Legenda flutuante em ação", "object-cover aspect-video")}
        </section>

        <section id="solution" className="space-y-4">
          <H2>{t("toc.solution")}</H2>
          <P>{t("solution1")}</P>
          <Table data={t.raw("solutionTable") as TableData} />
          {shot("/assets/depth/protipo2.png", "As 3 colunas lado a lado", "object-cover aspect-video")}
        </section>

        <section id="code" className="space-y-4">
          <H2>{t("toc.code")}</H2>
          <P>{t("code1")}</P>
        </section>

        <section id="result" className="space-y-4">
          <H2>{t("toc.result")}</H2>
          <P>{t("result1")}</P>
          <Table data={t.raw("resultTable") as TableData} />
          <Video src="/assets/depth/final.mp4" />
          <P>{t("result2")}</P>
          <Video src="/assets/depth/stratvision.mp4" />
        </section>

        <section id="after" className="space-y-4">
          <H2>{t("toc.after")}</H2>
          <P>{t("after1")}</P>
        </section>

        <section id="limits" className="space-y-4">
          <H2>{t("toc.limits")}</H2>
          <Ul items={t.raw("limits") as string[]} />
        </section>

        <section id="takeaways" className="space-y-4">
          <H2>{t("toc.takeaways")}</H2>
          <P>{t("takeaways1")}</P>
        </section>
      </article>

      {expandedImage && (
        <div
          className="z-50 fixed inset-0 flex justify-center items-center bg-surface-overlay backdrop-blur-sm p-4 sm:p-8 transition-all cursor-zoom-out"
          onClick={() => setExpandedImage(null)}
        >
          <div className="relative flex justify-center items-center w-full max-w-7xl max-h-[90vh]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={expandedImage} alt="Expanded view" className="shadow-2xl rounded-lg max-w-full max-h-[90vh] object-contain" />
          </div>
        </div>
      )}
    </main>
  );
}
