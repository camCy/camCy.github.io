import { useState } from "react";
import {
  Copy,
  Loader2,
  Maximize2,
  Mic,
  Sparkles,
  Square,
  Trash2,
  X,
} from "lucide-react";
import type { PortfolioContent } from "../data/portfolio";

interface Props {
  content: PortfolioContent["groq"];
}

type BubbleMode = "idle" | "recording" | "processing" | "menu";

const RADIAL_ACTIONS = [
  { id: "record", label: "Grabar", Icon: Mic, angleDeg: -90 },
  { id: "copy", label: "Copiar", Icon: Copy, angleDeg: -30 },
  { id: "close", label: "Cerrar", Icon: X, angleDeg: 30 },
  { id: "polish", label: "IA Polish", Icon: Sparkles, angleDeg: 90 },
  { id: "clear", label: "Limpiar", Icon: Trash2, angleDeg: 150 },
  { id: "expand", label: "Expandir", Icon: Maximize2, angleDeg: 210 },
] as const;

const BAR_HEIGHTS = [
  10, 16, 22, 18, 28, 36, 30, 42, 34, 46, 40, 46, 34, 42, 30, 36, 28, 18, 22,
  16, 12, 10,
];

export default function GroqBubbleDemo({ content }: Props) {
  const [mode, setMode] = useState<BubbleMode>("recording");

  const cycleMode = () => {
    setMode((prev) => {
      if (prev === "idle") return "recording";
      if (prev === "recording") return "processing";
      if (prev === "processing") return "menu";
      return "idle";
    });
  };

  return (
    <section id="groq-dictation" aria-labelledby="groq-heading" className="rule-t py-16 sm:py-24">
      <div className="mx-auto max-w-5xl px-5 sm:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          {/* Left Authentic Floating 200x200 Liquid-Glass Bubble Stage */}
          <div className="order-2 flex min-w-0 flex-col items-center lg:order-1 lg:col-span-5">
            <div
              className="relative flex h-[290px] w-full max-w-[340px] flex-col items-center justify-center overflow-hidden rounded-3xl"
              style={{
                background:
                  "radial-gradient(circle at 28% 22%, rgba(96, 165, 250, 0.28), transparent 48%), radial-gradient(circle at 75% 78%, rgba(52, 211, 153, 0.22), transparent 52%), linear-gradient(135deg, #10141c 0%, #192130 50%, #0d1118 100%)",
                border: "1px solid var(--rule)",
              }}
            >
              {/* Faint background desktop code hint being refracted */}
              <div
                aria-hidden="true"
                className="font-mono-label pointer-events-none absolute inset-4 select-none text-[10px] leading-relaxed text-white/15"
              >
                <div>crates/dictation-core/src/polish.rs</div>
                <div>pub fn filter_hallucinations(input: &amp;str)</div>
                <div className="mt-24">src-tauri/src/kroko.rs</div>
                <div>hotkey: GlobalShortcut::F9</div>
              </div>

              {/* Exact 6-action radial menu when open (mirrors RadialQuickMenu.tsx) */}
              {mode === "menu" &&
                RADIAL_ACTIONS.map(({ id, label, Icon, angleDeg }) => {
                  const rad = (angleDeg * Math.PI) / 180;
                  const dist = 78;
                  const x = Math.cos(rad) * dist;
                  const y = Math.sin(rad) * dist;
                  return (
                    <button
                      key={id}
                      type="button"
                      onClick={() => setMode(id === "record" ? "recording" : "idle")}
                      title={label}
                      aria-label={label}
                      className="pressable absolute z-20 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full text-white backdrop-blur-md"
                      style={{
                        transform: `translate(${x}px, ${y}px)`,
                        background: "rgba(255, 255, 255, 0.14)",
                        border: "1px solid rgba(255, 255, 255, 0.28)",
                        boxShadow: "0 8px 20px rgba(0,0,0,0.35)",
                      }}
                    >
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </button>
                  );
                })}

              {/* 96x96 Floating Glass Hub Bubble (interactive) */}
              <button
                type="button"
                onClick={cycleMode}
                aria-label="Toggle Groq-Dictation bubble state"
                className="pressable relative z-10 flex h-24 w-24 cursor-pointer items-center justify-center rounded-full backdrop-blur-xl"
                style={{
                  background:
                    "radial-gradient(circle at 30% 25%, rgba(255,255,255,0.28), rgba(255,255,255,0.08) 60%, rgba(12,18,30,0.45) 100%)",
                  border: "1px solid rgba(255, 255, 255, 0.34)",
                  boxShadow:
                    "0 18px 42px rgba(0,0,0,0.5), inset 0 1px 1px rgba(255,255,255,0.45), inset 0 -6px 16px rgba(56,189,248,0.14)",
                }}
              >
                {mode === "idle" && (
                  <Mic className="h-8 w-8 text-white" aria-hidden="true" />
                )}

                {mode === "recording" && (
                  <div className="flex h-12 items-center gap-[2px]" aria-hidden="true">
                    {BAR_HEIGHTS.map((h, i) => (
                      <span
                        key={i}
                        className="bubble-bar w-[2px] rounded-full bg-white"
                        style={{
                          height: `${h}px`,
                          animationDelay: `${(i % 7) * 90}ms`,
                        }}
                      />
                    ))}
                  </div>
                )}

                {mode === "processing" && (
                  <Loader2
                    className="h-8 w-8 animate-spin text-sky-300"
                    aria-hidden="true"
                  />
                )}

                {mode === "menu" && (
                  <Square className="h-5 w-5 fill-white text-white" aria-hidden="true" />
                )}
              </button>

              {/* Live local preview caption (Kroko-ASR) */}
              <div className="absolute right-4 bottom-3 left-4 text-center">
                {mode === "recording" ? (
                  <p className="text-[11px] font-medium leading-snug text-white/90">
                    “{content.captionText}”
                  </p>
                ) : (
                  <p className="font-mono-label text-[10px] text-white/55">
                    F9 · 200×200 Tauri Overlay · {content.modes[mode]}
                  </p>
                )}
              </div>
            </div>

            {/* Clean mode selector */}
            <div className="mt-4 flex flex-wrap justify-center gap-4">
              {(["idle", "recording", "processing", "menu"] as const).map((m) => (
                <button
                  key={m}
                  type="button"
                  onClick={() => setMode(m)}
                  className="pressable cursor-pointer border-b pb-0.5 text-xs font-medium"
                  style={{
                    borderColor: mode === m ? "var(--ink)" : "transparent",
                    color: mode === m ? "var(--ink)" : "var(--muted)",
                  }}
                >
                  {content.modes[m]}
                </button>
              ))}
            </div>
          </div>

          {/* Right Concise Copy Column */}
          <div className="order-1 min-w-0 lg:order-2 lg:col-span-7">
            <h2
              id="groq-heading"
              className="font-display text-3xl font-semibold sm:text-4xl"
              style={{ color: "var(--ink)" }}
            >
              {content.title}
            </h2>
            <p
              className="font-mono-label mt-1.5 text-xs"
              style={{ color: "var(--muted)" }}
            >
              {content.meta}
            </p>
            <p
              className="mt-5 text-base leading-relaxed"
              style={{ color: "var(--ink-2)" }}
            >
              {content.summary}
            </p>
            <p
              className="font-mono-label mt-4 text-xs leading-relaxed"
              style={{ color: "var(--muted)" }}
            >
              {content.stack}
            </p>
            <p className="mt-4 text-xs" style={{ color: "var(--muted)" }}>
              {content.branchNote}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
