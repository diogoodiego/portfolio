"use client";

import React from "react";
import Image from "next/image";
import { Navbar, FloatingTOC } from "@/components";
import { useTranslations } from "next-intl";
import { Diagram, PipelineDiagram, ProfilesDiagram, StepsDiagram, BeforeAfterDiagram } from "./diagrams";

type TableData = { head: string[]; rows: string[][] };
type Source = { pre: string; label: string; href: string; post: string };

const P = ({ children }: { children: React.ReactNode }) => (
  <p className="text-fg-secondary text-base sm:text-lg leading-relaxed">{children}</p>
);

const H2 = ({ children }: { children: React.ReactNode }) => (
  <h2 className="font-bold text-fg-primary text-2xl sm:text-3xl tracking-tight">{children}</h2>
);

const Fig = ({ src, caption, width, height }: { src: string; caption: string; width: number; height: number }) => (
  <figure className="space-y-3 pt-4 pb-6">
    <div className="bg-surface-panel border border-line-subtle rounded-2xl overflow-hidden">
      <Image src={src} alt={caption} width={width} height={height} className="w-full h-auto" />
    </div>
    <figcaption className="text-fg-tertiary text-sm">{caption}</figcaption>
  </figure>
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

type Item = { b: string; t: string };

const Ul = ({ items }: { items: (Item | string)[] }) => (
  <ul className="space-y-3 pl-6 text-fg-secondary text-base sm:text-lg marker:text-rose-500 leading-relaxed list-disc">
    {items.map((it, i) =>
      typeof it === "string" ? <li key={i}>{it}</li> : <li key={i}><strong className="text-fg-primary">{it.b}</strong> {it.t}</li>
    )}
  </ul>
);

const SECTIONS = ["context", "arrival", "constraint", "round1", "alternatives", "solution", "team", "validation", "after", "limits", "different", "sources"] as const;

export default function SmpWebCaseStudy() {
  const t = useTranslations("SmpWeb");
  const src = t.raw("contextSource") as Source;
  const tocItems = SECTIONS.map((id) => ({ id, title: t(`toc.${id}`) }));

  return (
    <main className="relative bg-surface-canvas selection:bg-rose-500 min-h-screen font-sans text-fg-secondary selection:text-fg-primary">
      <Navbar />
      <FloatingTOC items={tocItems} />

      <article className="space-y-12 mx-auto px-6 pt-28 pb-20 max-w-6xl">
        <header className="space-y-6">
          <div className="font-semibold text-rose-500 text-xs sm:text-sm tracking-wider">{t("meta")}</div>
          <h1 className="font-bold text-fg-primary text-4xl sm:text-5xl md:text-6xl leading-tight tracking-tight">{t("title")}</h1>
          <div className="text-fg-tertiary text-sm">{t("date")}</div>
          <h2 className="font-semibold text-fg-primary text-lg">{t("summaryTitle")}</h2>
          <Table data={t.raw("summary") as TableData} />
          <P>{t("intro")}</P>
        </header>

        <section id="context" className="space-y-4">
          <H2>{t("toc.context")}</H2>
          <P>{t("context1")}</P>
          <p className="text-fg-tertiary text-sm">
            {src.pre}
            <a href={src.href} target="_blank" rel="noopener noreferrer" className="text-fg-primary underline underline-offset-4 hover:text-rose-400">{src.label}</a>
            {src.post}
          </p>
          <P>{t("context2")}</P>
          <Diagram caption={t("fig.pipeline")}><PipelineDiagram /></Diagram>
          <Diagram caption={t("fig.profiles")}><ProfilesDiagram /></Diagram>
        </section>

        <section id="arrival" className="space-y-4">
          <H2>{t("toc.arrival")}</H2>
          <P>{t("arrival1")}</P>
          <Diagram caption={t("fig.steps")}><StepsDiagram /></Diagram>
        </section>

        <section id="constraint" className="space-y-4">
          <H2>{t("toc.constraint")}</H2>
          <P>{t("constraint1")}</P>
        </section>

        <section id="round1" className="space-y-4">
          <H2>{t("toc.round1")}</H2>
          <P>{t("round1_1")}</P>
          <Fig src="/assets/smp/problem.png" caption={t("fig.problem")} width={1920} height={1080} />
          <P>{t("round1_2")}</P>
        </section>

        <section id="alternatives" className="space-y-4">
          <H2>{t("toc.alternatives")}</H2>
          <Ul items={t.raw("alternatives") as Item[]} />
        </section>

        <section id="solution" className="space-y-4">
          <H2>{t("toc.solution")}</H2>
          <P>{t("solution1")}</P>
          <Ul items={t.raw("solutionList") as Item[]} />
          <Diagram caption={t("fig.beforeAfter")}><BeforeAfterDiagram /></Diagram>
          {/* source image is only 645px wide; keep it near native size */}
          <div className="max-w-2xl"><Fig src="/assets/smp/progress-block.png" caption={t("fig.progress")} width={645} height={340} /></div>
        </section>

        <section id="team" className="space-y-4">
          <H2>{t("toc.team")}</H2>
          <P>{t("team1")}</P>
          <P>{t("team2")}</P>
        </section>

        <section id="validation" className="space-y-4">
          <H2>{t("toc.validation")}</H2>
          <P>{t("validation1")}</P>
          <Table data={t.raw("validationTable") as TableData} />
          <P>{t("validation2")}</P>
        </section>

        <section id="after" className="space-y-4">
          <H2>{t("toc.after")}</H2>
          <P>{t("after1")}</P>
        </section>

        <section id="limits" className="space-y-4">
          <H2>{t("toc.limits")}</H2>
          <Ul items={t.raw("limits") as string[]} />
        </section>

        <section id="different" className="space-y-4">
          <H2>{t("toc.different")}</H2>
          <P>{t("different1")}</P>
        </section>

        <section id="sources" className="space-y-4">
          <H2>{t("toc.sources")}</H2>
          <ul className="space-y-2 text-fg-secondary marker:text-rose-500 text-base leading-relaxed list-disc list-inside">
            {(t.raw("sources") as Source[]).map((s) => (
              <li key={s.href}>
                {s.pre}
                <a href={s.href} target="_blank" rel="noopener noreferrer" className="text-fg-primary underline underline-offset-4 hover:text-rose-400">{s.label}</a>
                {s.post}
              </li>
            ))}
          </ul>
        </section>
      </article>
    </main>
  );
}
