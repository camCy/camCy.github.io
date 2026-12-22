import { useState } from "react";
import {
  Cloud,
  ExternalLink,
  Globe,
  LayoutDashboard,
  Smartphone,
} from "lucide-react";
import type { PortfolioContent, ProsavisLayer } from "../data/portfolio";

interface Props {
  content: PortfolioContent["prosavis"];
}

const LAYER_ICONS: Record<ProsavisLayer["id"], typeof Smartphone> = {
  mobile: Smartphone,
  backend: Cloud,
  panel: LayoutDashboard,
  web: Globe,
};

export default function ProsavisExplorer({ content }: Props) {
  const [activeLayerId, setActiveLayerId] =
    useState<ProsavisLayer["id"]>("mobile");
  const [activeScreenIdx, setActiveScreenIdx] = useState(0);

  const activeLayer =
    content.layers.find((l) => l.id === activeLayerId) ?? content.layers[0];
  const activeScreen = content.screens[activeScreenIdx] ?? content.screens[0];

  return (
    <section
      id="prosavis"
      aria-labelledby="prosavis-heading"
      className="border-b py-16 sm:py-20"
      style={{ borderColor: "var(--border-hairline)" }}
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Header Row */}
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-3xl">
            <p
              className="font-mono-tech text-xs font-semibold uppercase tracking-widest"
              style={{ color: "var(--accent-signal)" }}
            >
              {content.eyebrow}
            </p>
            <h2
              id="prosavis-heading"
              className="font-display mt-2 text-3xl font-bold sm:text-4xl"
              style={{ color: "var(--ink-primary)" }}
            >
              {content.title}
            </h2>
            <p
              className="mt-3 text-base leading-relaxed"
              style={{ color: "var(--ink-secondary)" }}
            >
              {content.subtitle}
            </p>
          </div>

          <div className="flex flex-col items-start gap-1.5 sm:items-end">
            <a
              href={content.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="tactile-btn inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold text-white"
              style={{ backgroundColor: "#1b365d" }}
            >
              {content.liveLabel}
              <ExternalLink className="h-4 w-4" aria-hidden="true" />
            </a>
            <span
              className="font-mono-tech text-[11px]"
              style={{ color: "var(--ink-muted)" }}
            >
              {content.storesNote}
            </span>
          </div>
        </div>

        {/* Verified Production Scale Bar */}
        <div className="surface-card mt-8 rounded-2xl p-5 sm:p-6">
          <div
            className="mb-4 flex flex-wrap items-center justify-between gap-2 border-b pb-3"
            style={{ borderColor: "var(--border-hairline)" }}
          >
            <span
              className="font-mono-tech text-xs font-semibold"
              style={{ color: "var(--brand-navy)" }}
            >
              {content.rolePeriod}
            </span>
            <span
              className="font-mono-tech text-xs"
              style={{ color: "var(--ink-muted)" }}
            >
              Pereira · Eje Cafetero · Cartago
            </span>
          </div>

          <dl className="grid grid-cols-2 gap-4 sm:grid-cols-4">
            {content.metrics.map((m) => (
              <div
                key={m.label}
                className="rounded-xl border px-4 py-3"
                style={{
                  borderColor: "var(--border-hairline)",
                  backgroundColor: "var(--bg-canvas)",
                }}
              >
                <dd
                  className="font-display tabular text-2xl font-bold sm:text-3xl"
                  style={{ color: "var(--brand-navy)" }}
                >
                  {m.value}
                </dd>
                <dt
                  className="mt-0.5 text-xs font-medium"
                  style={{ color: "var(--ink-muted)" }}
                >
                  {m.label}
                </dt>
              </div>
            ))}
          </dl>
        </div>

        {/* Main Grid: 4-Layer Architecture Explorer + Public Mobile Previews */}
        <div className="mt-6 grid items-start gap-6 lg:grid-cols-12">
          {/* Interactive 4-Layer Architecture Explorer */}
          <div className="surface-card rounded-2xl p-5 sm:p-6 lg:col-span-7">
            <h3
              className="font-mono-tech text-xs font-semibold uppercase tracking-wider"
              style={{ color: "var(--accent-signal)" }}
            >
              {content.explorerHeading}
            </h3>

            {/* Layer Selector Grid */}
            <div
              role="tablist"
              aria-label={content.explorerHeading}
              className="mt-4 grid grid-cols-2 gap-2.5 sm:grid-cols-4"
            >
              {content.layers.map((layer) => {
                const Icon = LAYER_ICONS[layer.id];
                const isSelected = layer.id === activeLayer.id;
                return (
                  <button
                    key={layer.id}
                    role="tab"
                    type="button"
                    aria-selected={isSelected}
                    aria-controls={`prosavis-panel-${layer.id}`}
                    onClick={() => setActiveLayerId(layer.id)}
                    className="tactile-btn flex cursor-pointer flex-col items-start gap-1.5 rounded-xl border p-3 text-left"
                    style={{
                      borderColor: isSelected
                        ? "var(--accent-signal)"
                        : "var(--border-hairline)",
                      backgroundColor: isSelected
                        ? "var(--accent-soft)"
                        : "var(--bg-canvas)",
                      color: "var(--ink-primary)",
                    }}
                  >
                    <Icon
                      className="h-4 w-4"
                      style={{
                        color: isSelected
                          ? "var(--accent-signal)"
                          : "var(--ink-muted)",
                      }}
                      aria-hidden="true"
                    />
                    <span className="text-xs font-bold leading-snug">
                      {layer.name}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Active Layer Detail Panel */}
            <div
              id={`prosavis-panel-${activeLayer.id}`}
              role="tabpanel"
              className="mt-5 rounded-xl border p-5"
              style={{
                borderColor: "var(--border-hairline)",
                backgroundColor: "var(--bg-canvas)",
              }}
            >
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h4
                  className="font-display text-lg font-bold"
                  style={{ color: "var(--ink-primary)" }}
                >
                  {activeLayer.name}
                </h4>
                <span
                  className="font-mono-tech text-xs"
                  style={{ color: "var(--accent-signal)" }}
                >
                  {activeLayer.tag}
                </span>
              </div>

              <p
                className="mt-2.5 text-sm leading-relaxed"
                style={{ color: "var(--ink-secondary)" }}
              >
                {activeLayer.summary}
              </p>

              <ul
                className="mt-4 space-y-2 text-sm leading-relaxed"
                style={{ color: "var(--ink-secondary)" }}
              >
                {activeLayer.highlights.map((item) => (
                  <li key={item} className="flex gap-2">
                    <span
                      style={{ color: "var(--accent-signal)" }}
                      aria-hidden="true"
                    >
                      ▸
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <ul className="mt-4 flex flex-wrap gap-1.5 border-t pt-4" style={{ borderColor: "var(--border-hairline)" }}>
                {activeLayer.stack.map((tech) => (
                  <li
                    key={tech}
                    className="font-mono-tech rounded-md px-2.5 py-1 text-xs font-medium"
                    style={{
                      backgroundColor: "var(--accent-soft)",
                      color: "var(--brand-navy)",
                    }}
                  >
                    {tech}
                  </li>
                ))}
              </ul>
            </div>

            {/* Compact System Data Flow Summary (always visible to users & AI crawlers) */}
            <div
              className="font-mono-tech mt-4 flex flex-wrap items-center justify-between gap-2 rounded-xl border px-3.5 py-2.5 text-[11px]"
              style={{
                borderColor: "var(--border-hairline)",
                color: "var(--ink-muted)",
              }}
            >
              <span>Flutter App (BLoC)</span>
              <span aria-hidden="true">⇄</span>
              <span>Cloud Functions v2 + Rules</span>
              <span aria-hidden="true">⇄</span>
              <span>React Admin + prosavis.com</span>
            </div>
          </div>

          {/* Public App Storefront Screenshots (Auto Light/Dark WebP) */}
          <div className="surface-card rounded-2xl p-5 sm:p-6 lg:col-span-5">
            <div className="flex items-center justify-between gap-2">
              <h3
                className="font-mono-tech text-xs font-semibold uppercase tracking-wider"
                style={{ color: "var(--accent-signal)" }}
              >
                {content.screensHeading}
              </h3>
              <span
                className="font-mono-tech text-[11px]"
                style={{ color: "var(--ink-muted)" }}
              >
                prosavis.com
              </span>
            </div>

            {/* Screen Switcher Pills */}
            <div className="mt-3 flex flex-wrap gap-1.5" role="tablist" aria-label={content.screensHeading}>
              {content.screens.map((screen, idx) => {
                const active = idx === activeScreenIdx;
                return (
                  <button
                    key={screen.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setActiveScreenIdx(idx)}
                    className="tactile-btn font-mono-tech cursor-pointer rounded-lg border px-3 py-1.5 text-xs font-semibold"
                    style={{
                      borderColor: active
                        ? "var(--accent-signal)"
                        : "var(--border-hairline)",
                      backgroundColor: active
                        ? "var(--accent-soft)"
                        : "var(--bg-canvas)",
                      color: active ? "var(--brand-navy)" : "var(--ink-secondary)",
                    }}
                  >
                    {screen.label}
                  </button>
                );
              })}
            </div>

            {/* Crisp Phone Frame showing real public WebP assets */}
            <figure className="mt-4 flex flex-col items-center">
              <div
                className="w-full max-w-[250px] overflow-hidden rounded-[26px] border-[5px] shadow-lg"
                style={{
                  borderColor: "#1e293b",
                  backgroundColor: "#0f172a",
                }}
              >
                <img
                  src={activeScreen.lightSrc}
                  alt={`Prosavis app — ${activeScreen.caption}`}
                  width="540"
                  height="1170"
                  loading="lazy"
                  decoding="async"
                  className="prosavis-img-light block h-auto w-full"
                />
                <img
                  src={activeScreen.darkSrc}
                  alt={`Prosavis app (dark) — ${activeScreen.caption}`}
                  width="540"
                  height="1170"
                  loading="lazy"
                  decoding="async"
                  className="prosavis-img-dark block h-auto w-full"
                />
              </div>
              <figcaption
                className="mt-3 text-center text-xs leading-relaxed"
                style={{ color: "var(--ink-muted)" }}
              >
                {activeScreen.caption}
              </figcaption>
            </figure>
          </div>
        </div>
      </div>
    </section>
  );
}
