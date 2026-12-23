import { useState } from "react";
import type { PortfolioContent, ProsavisLayer } from "../data/portfolio";

interface Props {
  content: PortfolioContent["prosavis"];
  workLabel: string;
}

export default function ProsavisExplorer({ content, workLabel }: Props) {
  const [activeId, setActiveId] = useState<ProsavisLayer["id"]>("mobile");
  const active =
    content.layers.find((l) => l.id === activeId) ?? content.layers[0];

  return (
    <section
      id="work"
      aria-labelledby="prosavis-heading"
      className="rule-t py-16 sm:py-24"
    >
      <div className="mx-auto max-w-5xl px-5 sm:px-8">
        <p
          className="font-mono-label text-xs uppercase tracking-wider"
          style={{ color: "var(--muted)" }}
        >
          {workLabel}
        </p>

        {/* Title Row */}
        <div className="mt-8 flex flex-wrap items-baseline justify-between gap-4">
          <div>
            <h2
              id="prosavis-heading"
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
          </div>
          <a
            href={content.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm font-medium underline decoration-1 underline-offset-4 transition-opacity hover:opacity-70"
            style={{ color: "var(--accent)" }}
          >
            {content.liveLabel}
          </a>
        </div>

        <p
          className="mt-5 max-w-2xl text-base leading-relaxed"
          style={{ color: "var(--ink-2)" }}
        >
          {content.summary}
        </p>

        <p
          className="font-mono-label tabular mt-3 text-xs font-medium"
          style={{ color: "var(--ink)" }}
        >
          {content.stats}
        </p>

        {/* Clean Real Phone Screenshots — floating naturally on the canvas */}
        <div className="mt-10 grid grid-cols-3 gap-4 sm:gap-7">
          {content.screens.map((screen) => (
            <figure key={screen.id} className="min-w-0">
              <div
                className="overflow-hidden rounded-[20px] shadow-[0_18px_40px_-18px_rgba(0,0,0,0.32)] sm:rounded-[28px]"
                style={{ backgroundColor: "#141618" }}
              >
                <img
                  src={screen.lightSrc}
                  alt={screen.alt}
                  width="540"
                  height="1170"
                  loading="lazy"
                  decoding="async"
                  className="prosavis-img-light block h-auto w-full"
                />
                <img
                  src={screen.darkSrc}
                  alt={screen.alt}
                  width="540"
                  height="1170"
                  loading="lazy"
                  decoding="async"
                  className="prosavis-img-dark block h-auto w-full"
                />
              </div>
            </figure>
          ))}
        </div>

        {/* Minimal underlined tab switcher for the 4 layers (zero card clutter) */}
        <div className="rule-t mt-10 pt-6">
          <div
            role="tablist"
            aria-label="Prosavis architecture layers"
            className="flex flex-wrap gap-x-6 gap-y-2"
          >
            {content.layers.map((layer) => {
              const selected = layer.id === active.id;
              return (
                <button
                  key={layer.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setActiveId(layer.id)}
                  className="pressable cursor-pointer border-b-2 pb-1.5 text-sm font-medium"
                  style={{
                    borderColor: selected ? "var(--ink)" : "transparent",
                    color: selected ? "var(--ink)" : "var(--muted)",
                  }}
                >
                  {layer.name}
                </button>
              );
            })}
          </div>

          <div
            role="tabpanel"
            className="mt-4 flex flex-col justify-between gap-2 sm:flex-row sm:items-baseline"
          >
            <p
              className="max-w-2xl text-sm leading-relaxed"
              style={{ color: "var(--ink-2)" }}
            >
              {active.note}
            </p>
            <span
              className="font-mono-label shrink-0 text-xs"
              style={{ color: "var(--muted)" }}
            >
              {active.stack}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
