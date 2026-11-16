import React from "react";
import { useTranslations } from "next-intl";

const INK = "#1c1917";
const LINE = "#57534e";
const BLUE = "#3b82f6";

export const Diagram = ({ caption, children }: { caption: string; children: React.ReactNode }) => (
  <figure className="space-y-3 pt-4 pb-6">
    <div className="bg-surface-panel p-5 sm:p-8 border border-line-subtle rounded-2xl">{children}</div>
    <figcaption className="text-fg-tertiary text-sm">{caption}</figcaption>
  </figure>
);

/* ---------- Da sonda à tela ---------- */

export function PipelineDiagram() {
  const t = useTranslations("SmpWeb.diagrams.pipeline");
  const label = (x: number, title: string, sub: string) => (
    <g textAnchor="middle">
      <text x={x} y={266} fill="#fafaf9" fontSize={14} fontWeight={600}>{title}</text>
      <text x={x} y={284} fill="#a8a29e" fontSize={12}>{sub}</text>
    </g>
  );
  return (
    <svg viewBox="0 0 800 295" className="w-full h-auto" role="img" aria-label={`${t("rig")} → ${t("cabin")} → ${t("cloud")} → ${t("web")}`}>
      <defs>
        <marker id="pipe-arrow" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="7" markerHeight="7" orient="auto">
          <path d="M0 0 L10 5 L0 10 z" fill={BLUE} />
        </marker>
      </defs>
      <line x1={20} y1={238} x2={440} y2={238} stroke={LINE} strokeWidth={2} />
      <line x1={580} y1={238} x2={790} y2={238} stroke={LINE} strokeWidth={2} />

      {/* sonda */}
      <g stroke="#d6d3d1" strokeWidth={2.5} strokeLinejoin="round">
        <line x1={95} y1={208} x2={118} y2={42} />
        <line x1={165} y1={208} x2={142} y2={42} />
        {[70, 100, 130, 160, 190].map((y, i) => {
          const k = (y - 42) / 166;
          const l = 118 - 23 * k, r = 142 + 23 * k;
          const k2 = (y + 30 - 42) / 166;
          return i < 4 ? (
            <g key={y} strokeWidth={1.5} stroke="#a8a29e">
              <line x1={l} y1={y} x2={r} y2={y} />
              <line x1={l} y1={y} x2={142 + 23 * k2} y2={y + 30} />
              <line x1={r} y1={y} x2={118 - 23 * k2} y2={y + 30} />
            </g>
          ) : null;
        })}
        <line x1={130} y1={42} x2={130} y2={208} stroke="#78716c" strokeWidth={4} />
        <rect x={108} y={28} width={44} height={14} rx={3} fill="#f97316" stroke={INK} />
        <rect x={122} y={118} width={16} height={18} rx={3} fill="#1e40af" stroke={INK} />
        <rect x={72} y={208} width={116} height={30} fill="#ea580c" stroke={INK} />
        <path d="M72 208 L188 238 M188 208 L72 238" stroke={INK} strokeWidth={1.5} />
      </g>

      {/* cabine */}
      <g strokeLinejoin="round">
        <rect x={240} y={158} width={170} height={80} rx={3} fill="#1e3a5f" stroke="#93c5fd" strokeWidth={2} />
        <line x1={232} y1={158} x2={418} y2={158} stroke="#d6d3d1" strokeWidth={3} />
        <rect x={276} y={176} width={44} height={24} rx={4} fill="#0c0a09" stroke="#93c5fd" strokeWidth={2} />
        <rect x={282} y={182} width={18} height={10} fill={BLUE} />
        <rect x={360} y={186} width={26} height={52} fill="#0c0a09" stroke="#93c5fd" strokeWidth={2} />
        <line x1={325} y1={158} x2={325} y2={140} stroke="#d6d3d1" strokeWidth={2} />
        <path d="M308 142 L340 128 L332 146 z" fill="#e7e5e4" stroke={INK} />
        <path d="M346 120 q6 8 0 16 M354 114 q10 14 0 28" fill="none" stroke={BLUE} strokeWidth={2} strokeLinecap="round" />
      </g>

      {/* fluxo */}
      <path d="M360 108 Q 395 50 450 62" fill="none" stroke={BLUE} strokeWidth={3} strokeDasharray="0.1 8" strokeLinecap="round" markerEnd="url(#pipe-arrow)" />
      <text x={330} y={82} fill="#a8a29e" fontSize={12} textAnchor="middle">{t("data")}</text>
      <path d="M478 72 a18 18 0 0 1 14 -28 a24 24 0 0 1 44 -6 a20 20 0 0 1 32 16 a14 14 0 0 1 -4 22 z" fill="#292524" stroke="#d6d3d1" strokeWidth={2.5} strokeLinejoin="round" />
      <text x={522} y={67} fill="#fafaf9" fontSize={13} fontWeight={600} textAnchor="middle">{t("cloud")}</text>
      <path d="M576 60 Q 650 50 690 100" fill="none" stroke={BLUE} strokeWidth={3} strokeDasharray="0.1 8" strokeLinecap="round" markerEnd="url(#pipe-arrow)" />
      <text x={650} y={36} fill="#a8a29e" fontSize={12} textAnchor="middle">{t("indicators")}</text>

      {/* monitor */}
      <g>
        <rect x={600} y={112} width={180} height={106} rx={10} fill="#0c0a09" stroke="#d6d3d1" strokeWidth={2.5} />
        <rect x={612} y={124} width={156} height={6} rx={3} fill="#292524" />
        {[612, 664, 716].map((x) => <rect key={x} x={x} y={136} width={48} height={14} rx={3} fill="none" stroke="#57534e" />)}
        <path d="M614 162 L640 172 L670 204" fill="none" stroke="#f97316" strokeWidth={2.5} />
        <path d="M614 164 L642 176 L668 200" fill="none" stroke="#78716c" strokeWidth={1.5} strokeDasharray="3 3" />
        <rect x={700} y={164} width={60} height={5} rx={2.5} fill={BLUE} />
        <line x1={748} y1={159} x2={748} y2={174} stroke="#fafaf9" strokeWidth={2} />
        <rect x={700} y={180} width={48} height={5} rx={2.5} fill="#22c55e" />
        <rect x={700} y={192} width={26} height={5} rx={2.5} fill="#f97316" />
        <rect x={700} y={204} width={14} height={5} rx={2.5} fill="#6366f1" />
        <rect x={680} y={218} width={20} height={14} fill="#44403c" />
        <rect x={660} y={232} width={60} height={6} rx={3} fill="#57534e" />
      </g>

      {label(130, t("rig"), t("rigSub"))}
      {label(325, t("cabin"), t("cabinSub"))}
      {label(690, t("web"), t("webSub"))}
    </svg>
  );
}

/* ---------- Perfis ---------- */

type Kind = "geo" | "eng" | "op";

function Person({ kind }: { kind: Kind }) {
  const shirt = { geo: "#10b981", eng: "#2563eb", op: "#6d28d9" }[kind];
  const SKIN = "#fbcfb4";
  // 3/4 view facing left, thin outline cartoon style
  return (
    <svg viewBox="0 0 160 200" className="mx-auto w-full max-w-[150px] h-auto" aria-hidden>
      <ellipse cx={84} cy={189} rx={30} ry={4} fill="#000" opacity={0.35} />
      <g stroke={INK} strokeWidth={2} strokeLinejoin="round" strokeLinecap="round">
        {/* pernas finas e tênis */}
        <rect x={71} y={156} width={6} height={24} fill={SKIN} />
        <rect x={88} y={156} width={6} height={24} fill={SKIN} />
        <path d="M60 188 Q58 179 67 179 L78 179 L78 188 Z" fill="#f5f5f4" />
        <path d="M77 188 Q75 179 84 179 L95 179 L95 188 Z" fill="#f5f5f4" />
        <path d="M60 185 h18 M77 185 h18" strokeWidth={1.5} />
        {/* bermuda */}
        <path d="M69 138 L97 138 L100 158 L84 158 L83 148 L82 158 L66 158 Z" fill="#1e3a8a" />
        {/* braço de trás */}
        <path d="M101 116 Q104 128 103 136" fill="none" stroke={INK} strokeWidth={7} />
        <path d="M101 116 Q104 128 103 136" fill="none" stroke={SKIN} strokeWidth={4} />
        <circle cx={103} cy={138} r={3.5} fill={SKIN} />
        {/* camiseta */}
        <path d="M70 98 Q83 94 96 98 L105 117 L97 119 L96 140 L70 140 L69 119 L61 117 Z" fill={shirt} />
        <path d="M69 119 L70 108 M97 119 L96 108" fill="none" strokeWidth={1.5} />
        {/* braço da frente */}
        <path d="M65 117 Q62 128 62 135" fill="none" stroke={INK} strokeWidth={7} />
        <path d="M65 117 Q62 128 62 135" fill="none" stroke={SKIN} strokeWidth={4} />

        {kind === "geo" && (
          <>
            <path d="M62 137 L52 118" stroke="#78716c" strokeWidth={3.5} />
            <rect x={43} y={111} width={17} height={7} rx={1.5} fill="#d6d3d1" transform="rotate(-28 52 115)" />
          </>
        )}
        {kind === "eng" && (
          <>
            <rect x={46} y={120} width={18} height={24} rx={2} fill="#f5f5f4" />
            <rect x={51} y={117} width={8} height={5} rx={1} fill="#a8a29e" strokeWidth={1.5} />
            <path d="M50 128 h10 M50 133 h10 M50 138 h7" stroke="#a8a29e" strokeWidth={1.5} />
          </>
        )}
        {kind === "op" && (
          <>
            <rect x={50} y={131} width={10} height={11} rx={2} fill="#ea580c" />
            <path d="M52 127 q-2 -3 0 -6 M57 127 q-2 -3 0 -6" fill="none" stroke="#a8a29e" strokeWidth={1.5} />
          </>
        )}
        <circle cx={62} cy={137} r={3.5} fill={SKIN} />

        {/* pescoço, orelha e cabeça alta com focinho */}
        <rect x={78} y={90} width={10} height={9} fill={SKIN} />
        <path d="M98 58 q9 0 9 7 q0 7 -9 7" fill={SKIN} />
        <path d="M100 32 L100 78 Q100 93 86 93 L66 93 Q56 92 57 84 Q58 77 64 76 L64 40 Q64 32 72 32 Z" fill={SKIN} />
        <path d="M61 84 q8 4 15 -2" fill="none" />
        {/* nariz e olhos saltados */}
        <path d="M63 63 Q53 62 53 67 Q53 72 63 71" fill={SKIN} />
        <circle cx={77} cy={53} r={10} fill="#fff" />
        <circle cx={61} cy={54} r={10} fill="#fff" />
        <circle cx={73} cy={54} r={2} fill={INK} stroke="none" />
        <circle cx={57} cy={55} r={2} fill={INK} stroke="none" />

        {kind === "geo" && (
          <>
            <ellipse cx={80} cy={35} rx={32} ry={5} fill="#ea580c" />
            <path d="M66 34 q1 -20 16 -20 q15 0 16 20 z" fill="#ea580c" />
          </>
        )}
        {kind === "eng" && (
          <>
            <path d="M63 37 q0 -24 19 -24 q19 0 19 24 z" fill="#facc15" />
            <rect x={52} y={34} width={51} height={6} rx={3} fill="#facc15" />
          </>
        )}
        {kind === "op" && (
          <>
            <path d="M63 38 q0 -26 19 -26 q19 0 19 26 z" fill="#1e3a8a" />
            <path d="M64 37 q-12 0 -15 4 l15 0 z" fill="#1e3a8a" />
            <path d="M80 13 q20 0 22 42" fill="none" strokeWidth={3.5} />
            <rect x={97} y={53} width={10} height={17} rx={4} fill={INK} />
            <path d="M99 69 q-4 17 -28 16" fill="none" strokeWidth={1.5} />
          </>
        )}
      </g>
    </svg>
  );
}

export function ProfilesDiagram() {
  const t = useTranslations("SmpWeb.diagrams.profiles");
  const people: Kind[] = ["geo", "eng", "op"];
  return (
    <div className="space-y-6">
      <div className="mx-auto px-6 py-3 border-2 border-blue-500/70 bg-blue-500/10 rounded-full w-fit max-w-full font-semibold text-fg-primary text-sm sm:text-base text-center">
        {t("question")}
      </div>
      <div className="gap-3 sm:gap-8 grid grid-cols-3">
        {people.map((k) => (
          <div key={k} className="space-y-3 text-center">
            <div className="flex flex-col items-center gap-1" aria-hidden>
              <span className="border-2 border-blue-500/70 rounded-full size-2" />
              <span className="border-2 border-blue-500/70 rounded-full size-3" />
            </div>
            <Person kind={k} />
            <div>
              <div className="font-semibold text-fg-primary text-sm sm:text-base">{t(k)}</div>
              <div className="text-fg-tertiary text-xs sm:text-sm">{t(`${k}Sub`)}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ---------- Etapas ---------- */

export function StepsDiagram() {
  const t = useTranslations("SmpWeb.diagrams");
  const steps = t.raw("steps") as { title: string; lines: string[] }[];
  return (
    <ol className="gap-3 sm:gap-4 grid sm:grid-cols-3">
      {steps.map((s, i) => (
        <li
          key={s.title}
          className={`relative rounded-xl border p-4 ${i === 4 ? "border-blue-500 bg-blue-500/10" : "border-line-default bg-surface-canvas/40"}`}
        >
          <span className="top-4 right-4 absolute font-mono text-fg-disabled text-xs">{String(i + 1).padStart(2, "0")}</span>
          <div className="font-semibold text-fg-primary">{s.title}</div>
          {s.lines.map((l) => (
            <div key={l} className="text-fg-tertiary text-sm">{l}</div>
          ))}
        </li>
      ))}
    </ol>
  );
}

/* ---------- Antes e depois ---------- */

export function BeforeAfterDiagram() {
  const t = useTranslations("SmpWeb.diagrams.beforeAfter");
  return (
    <div className="gap-8 md:gap-0 grid md:grid-cols-2 md:divide-x divide-line-default">
      <div className="space-y-3 md:pr-8">
        <div className="font-semibold text-fg-secondary text-sm">{t("before")}</div>
        <svg viewBox="0 0 320 170" className="w-full h-auto" role="img" aria-label={t("before")}>
          <line x1={30} y1={10} x2={30} y2={150} stroke={LINE} />
          <line x1={30} y1={10} x2={310} y2={10} stroke={LINE} />
          <text x={22} y={14} fill="#a8a29e" fontSize={11} textAnchor="end">0 m</text>
          <text x={310} y={166} fill="#a8a29e" fontSize={11} textAnchor="end">{t("time")}</text>
          <polyline points="32,14 90,45 150,58 210,72 300,128" fill="none" stroke="#a8a29e" strokeWidth={2} strokeDasharray="5 4" />
          <polyline points="32,14 90,48 150,72 210,82 300,130" fill="none" stroke="#f97316" strokeWidth={3} strokeLinejoin="round" />
          <g fontSize={11}>
            <line x1={44} y1={128} x2={62} y2={128} stroke="#a8a29e" strokeWidth={2} strokeDasharray="4 3" />
            <text x={68} y={132} fill="#a8a29e">{t("planned")}</text>
            <line x1={140} y1={128} x2={158} y2={128} stroke="#f97316" strokeWidth={3} />
            <text x={164} y={132} fill="#f97316">{t("observed")}</text>
          </g>
        </svg>
        <p className="text-fg-secondary text-sm">{t("beforeQ")}</p>
        <p className="font-semibold text-fg-tertiary text-sm">{t("beforeR")}</p>
      </div>
      <div className="flex flex-col space-y-3 md:pl-8">
        <div className="font-semibold text-fg-secondary text-sm">{t("after")}</div>
        <div className="flex flex-col justify-center gap-5 py-4 grow">
          <div>
            <div className="flex items-baseline gap-3">
              <span className="font-bold text-fg-primary text-4xl tabular-nums">{t("value")}</span>
              <span className="font-semibold text-emerald-400 tabular-nums">{t("delta")}</span>
            </div>
            <div className="text-fg-tertiary text-sm">{t("target")}</div>
          </div>
          <div>
            <div className="relative bg-surface-raised rounded-full h-3">
              <div className="bg-blue-500 rounded-full h-full" style={{ width: "85.5%" }} />
              <div className="top-1/2 absolute bg-fg-primary w-0.5 h-6 -translate-y-1/2" style={{ left: "85.4%" }} />
            </div>
            <div className="relative h-5 text-fg-tertiary text-xs">
              <span className="absolute -translate-x-1/2" style={{ left: "85.4%", top: 6 }}>{t("plan")}</span>
            </div>
          </div>
        </div>
        <p className="text-fg-secondary text-sm">{t("afterQ")}</p>
        <p className="font-semibold text-emerald-400 text-sm">{t("afterR")}</p>
      </div>
    </div>
  );
}
