import { useMemo, useState } from "react";
import {
  Eye,
  EyeOff,
  Handshake,
  Home,
  Mic,
  Moon,
  RotateCcw,
  ShieldCheck,
  Sun,
  Wallet,
} from "lucide-react";
import type { Locale, PortfolioContent } from "../data/portfolio";
import {
  INITIAL_ACCOUNTS,
  INITIAL_LOANS,
  INITIAL_TRANSACTIONS,
  VOICE_PRESETS,
  applyVoicePreset,
  computeFlowSummary,
  computeTotalBalance,
  formatCop,
  type DemoAccount,
  type DemoTransaction,
  type VoicePreset,
} from "../lib/mibSimulator";

interface Props {
  content: PortfolioContent["mib"];
  locale: Locale;
}

type TabId = "home" | "accounts" | "loans" | "voice";

export default function MibInteractiveDemo({ content, locale }: Props) {
  const [accounts, setAccounts] = useState<DemoAccount[]>(INITIAL_ACCOUNTS);
  const [transactions, setTransactions] =
    useState<DemoTransaction[]>(INITIAL_TRANSACTIONS);
  const [activeTab, setActiveTab] = useState<TabId>("home");
  const [balanceVisible, setBalanceVisible] = useState(true);
  const [phoneDark, setPhoneDark] = useState(false);
  const [simulateFallback, setSimulateFallback] = useState(false);
  const [lastVoiceLog, setLastVoiceLog] = useState<{
    utterance: string;
    engine: string;
    latencyMs: number;
    jsonPayload: Record<string, string | number>;
  } | null>(null);

  const totalBalance = useMemo(() => computeTotalBalance(accounts), [accounts]);
  const flow = useMemo(() => computeFlowSummary(transactions), [transactions]);

  const handleRunVoice = (preset: VoicePreset) => {
    const result = applyVoicePreset(
      accounts,
      transactions,
      preset,
      simulateFallback
    );
    setAccounts(result.accounts);
    setTransactions(result.transactions);
    setLastVoiceLog({
      utterance: preset.utterance,
      engine: result.engine,
      latencyMs: result.latencyMs,
      jsonPayload: result.jsonPayload,
    });
    setActiveTab("voice");
  };

  const handleReset = () => {
    setAccounts(INITIAL_ACCOUNTS);
    setTransactions(INITIAL_TRANSACTIONS);
    setLastVoiceLog(null);
  };

  // Exact MIB colors from lib/core/app_theme.dart
  const phoneTheme = phoneDark
    ? {
        bg: "#1A1A1D",
        card: "#3B1C32",
        appBar: "#3B1C32",
        primary: "#6A1E55",
        accent: "#A64D79",
        text: "#FFFFFF",
        muted: "#E2E8F0",
        border: "#6A1E55",
        balanceGrad: "linear-gradient(135deg, #6A1E55 0%, #3B1C32 100%)",
      }
    : {
        bg: "#F8F9FF",
        card: "#FFFFFF",
        appBar: "#0404E2",
        primary: "#0404E2",
        accent: "#4040FB",
        text: "#1E293B",
        muted: "#64748B",
        border: "#E2E8F0",
        balanceGrad: "linear-gradient(135deg, #0404E2 0%, #4040FB 100%)",
      };

  const donutRadius = 32;
  const donutCircumference = 2 * Math.PI * donutRadius;
  const incomeStroke = (flow.incomePercent / 100) * donutCircumference;

  return (
    <section
      id="mib"
      aria-labelledby="mib-heading"
      className="border-b py-16 sm:py-20"
      style={{ borderColor: "var(--border-hairline)" }}
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid items-start gap-10 lg:grid-cols-12">
          {/* Left Architecture & Interactive Voice Controls */}
          <div className="lg:col-span-7">
            <div className="flex flex-wrap items-center gap-2.5">
              <p
                className="font-mono-tech text-xs font-semibold uppercase tracking-widest"
                style={{ color: "var(--accent-signal)" }}
              >
                {content.eyebrow}
              </p>
              <span
                className="font-mono-tech inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[11px] font-semibold"
                style={{
                  backgroundColor: "var(--status-emerald-bg)",
                  color: "var(--status-emerald)",
                }}
              >
                <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
                {content.demoBadge}
              </span>
            </div>

            <h2
              id="mib-heading"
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

            <p
              className="font-mono-tech mt-3 text-xs"
              style={{ color: "var(--ink-muted)" }}
            >
              {content.privacyNote}
            </p>

            <ul
              className="mt-5 space-y-2.5 text-sm leading-relaxed"
              style={{ color: "var(--ink-secondary)" }}
            >
              {content.architectureBullets.map((bullet) => (
                <li key={bullet} className="flex gap-2">
                  <span
                    style={{ color: "var(--accent-signal)" }}
                    aria-hidden="true"
                  >
                    ▸
                  </span>
                  <span>{bullet}</span>
                </li>
              ))}
            </ul>

            {/* Voice-to-Transaction Interactive Trigger Box */}
            <div className="surface-card mt-6 rounded-2xl p-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span
                  className="font-mono-tech text-xs font-semibold uppercase tracking-wider"
                  style={{ color: "var(--brand-navy)" }}
                >
                  {content.voicePromptLabel}
                </span>
                <button
                  type="button"
                  onClick={handleReset}
                  className="tactile-btn font-mono-tech inline-flex cursor-pointer items-center gap-1 rounded-lg border px-2.5 py-1 text-[11px] font-medium"
                  style={{
                    borderColor: "var(--border-hairline)",
                    color: "var(--ink-muted)",
                  }}
                >
                  <RotateCcw className="h-3 w-3" aria-hidden="true" />
                  {content.resetLabel}
                </button>
              </div>

              <div className="mt-3 flex flex-wrap gap-2">
                {VOICE_PRESETS.map((preset) => (
                  <button
                    key={preset.id}
                    type="button"
                    onClick={() => handleRunVoice(preset)}
                    className="tactile-btn inline-flex cursor-pointer items-center gap-1.5 rounded-xl border px-3 py-2 text-left text-xs font-medium"
                    style={{
                      borderColor: "var(--border-strong)",
                      backgroundColor: "var(--bg-canvas)",
                      color: "var(--ink-primary)",
                    }}
                  >
                    <Mic
                      className="h-3.5 w-3.5 shrink-0"
                      style={{ color: "var(--accent-signal)" }}
                      aria-hidden="true"
                    />
                    <span>“{preset.utterance}”</span>
                  </button>
                ))}
              </div>

              <label
                className="mt-4 flex cursor-pointer items-center gap-2.5 text-xs select-none"
                style={{ color: "var(--ink-secondary)" }}
              >
                <input
                  type="checkbox"
                  checked={simulateFallback}
                  onChange={(e) => setSimulateFallback(e.target.checked)}
                  className="h-4 w-4 rounded accent-blue-600"
                />
                <span>{content.fallbackToggleLabel}</span>
              </label>

              {lastVoiceLog && (
                <div
                  className="mt-4 overflow-x-auto rounded-xl border p-3.5"
                  style={{
                    borderColor: "var(--border-hairline)",
                    backgroundColor: "#0b1628",
                    color: "#e2e8f0",
                  }}
                >
                  <div className="font-mono-tech mb-1.5 flex flex-wrap items-center justify-between gap-2 text-[11px]">
                    <span style={{ color: "#38bdf8" }}>{lastVoiceLog.engine}</span>
                    <span style={{ color: "#34d399" }}>
                      {lastVoiceLog.latencyMs}ms · SQLite INSERT OK
                    </span>
                  </div>
                  <pre className="font-mono-tech text-[11px] leading-relaxed">
                    <code>{JSON.stringify(lastVoiceLog.jsonPayload, null, 2)}</code>
                  </pre>
                </div>
              )}
            </div>

            <ul className="mt-5 flex flex-wrap gap-1.5" aria-label="MIB stack">
              {content.stack.map((tech) => (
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

          {/* Right Realistic Flutter Phone Demo Frame */}
          <div className="flex justify-center lg:col-span-5">
            <div
              className="w-full max-w-[340px] overflow-hidden rounded-[32px] border-[6px] shadow-2xl"
              style={{
                borderColor: "#1e293b",
                backgroundColor: phoneTheme.bg,
                color: phoneTheme.text,
              }}
              aria-label="MIB Interactive App Simulator"
            >
              {/* MIB App Bar */}
              <div
                className="flex items-center justify-between px-4 py-3 text-white"
                style={{ backgroundColor: phoneTheme.appBar }}
              >
                <div className="flex items-center gap-2">
                  <span className="font-display text-sm font-bold tracking-wide">
                    MIB
                  </span>
                  <span className="rounded bg-white/15 px-1.5 py-0.5 text-[10px] font-semibold">
                    DEMO
                  </span>
                </div>
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => setBalanceVisible((v) => !v)}
                    className="tactile-btn inline-flex h-7 w-7 cursor-pointer items-center justify-center rounded-full bg-white/15"
                    aria-label={
                      locale === "es"
                        ? "Mostrar u ocultar saldo"
                        : "Show or hide balance"
                    }
                  >
                    {balanceVisible ? (
                      <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                    ) : (
                      <EyeOff className="h-3.5 w-3.5" aria-hidden="true" />
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={() => setPhoneDark((d) => !d)}
                    className="tactile-btn inline-flex h-7 w-7 cursor-pointer items-center justify-center rounded-full bg-white/15"
                    aria-label={
                      locale === "es"
                        ? "Cambiar tema interno de MIB"
                        : "Toggle MIB internal theme"
                    }
                  >
                    {phoneDark ? (
                      <Sun className="h-3.5 w-3.5" aria-hidden="true" />
                    ) : (
                      <Moon className="h-3.5 w-3.5" aria-hidden="true" />
                    )}
                  </button>
                </div>
              </div>

              {/* Phone Body */}
              <div className="min-h-[430px] p-4">
                {/* Balance Total Card */}
                <div
                  className="rounded-2xl p-4 text-white shadow-md"
                  style={{ background: phoneTheme.balanceGrad }}
                >
                  <div className="flex items-center justify-between text-[11px] opacity-85">
                    <span>Balance Total (COP)</span>
                    <span>{accounts.length} cuentas · SQLite</span>
                  </div>
                  <div className="font-display tabular mt-1.5 text-2xl font-bold">
                    {balanceVisible ? formatCop(totalBalance) : "$ •••••••••"}
                  </div>
                </div>

                {/* Tab Content */}
                {activeTab === "home" && (
                  <div className="mt-4 space-y-3">
                    {/* Monthly Flow Donut Chart (mirrors fl_chart PieChart) */}
                    <div
                      className="flex items-center gap-4 rounded-2xl border p-3.5"
                      style={{
                        backgroundColor: phoneTheme.card,
                        borderColor: phoneTheme.border,
                      }}
                    >
                      <svg
                        width="82"
                        height="82"
                        viewBox="0 0 82 82"
                        className="shrink-0 -rotate-90"
                        role="img"
                        aria-label="Income vs expense chart"
                      >
                        <circle
                          cx="41"
                          cy="41"
                          r={donutRadius}
                          fill="none"
                          stroke="#EF4444"
                          strokeWidth="10"
                        />
                        <circle
                          cx="41"
                          cy="41"
                          r={donutRadius}
                          fill="none"
                          stroke="#10B981"
                          strokeWidth="10"
                          strokeDasharray={`${incomeStroke} ${donutCircumference}`}
                        />
                      </svg>
                      <div className="min-w-0 flex-1 space-y-1.5 text-xs">
                        <div className="font-semibold">
                          {locale === "es" ? "Resumen Mensual" : "Monthly Summary"}
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="flex items-center gap-1.5">
                            <span className="h-2 w-2 rounded-full bg-emerald-500"></span>
                            {locale === "es" ? "Ingresos" : "Income"}
                          </span>
                          <span className="tabular font-semibold text-emerald-500">
                            {flow.incomePercent}%
                          </span>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="flex items-center gap-1.5">
                            <span className="h-2 w-2 rounded-full bg-red-500"></span>
                            {locale === "es" ? "Egresos" : "Expenses"}
                          </span>
                          <span className="tabular font-semibold text-red-500">
                            {flow.expensePercent}%
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Recent Transactions */}
                    <div
                      className="rounded-2xl border p-3.5"
                      style={{
                        backgroundColor: phoneTheme.card,
                        borderColor: phoneTheme.border,
                      }}
                    >
                      <div className="mb-2 text-xs font-semibold">
                        {locale === "es"
                          ? "Movimientos recientes"
                          : "Recent transactions"}
                      </div>
                      <ul className="space-y-2">
                        {transactions.slice(0, 3).map((tx) => (
                          <li
                            key={tx.id}
                            className="flex items-center justify-between gap-2 text-xs"
                          >
                            <div className="min-w-0">
                              <div className="truncate font-medium">
                                {tx.description}
                              </div>
                              <div
                                className="text-[10px]"
                                style={{ color: phoneTheme.muted }}
                              >
                                {tx.accountName} · {tx.dateLabel}
                              </div>
                            </div>
                            <span
                              className="tabular shrink-0 font-semibold"
                              style={{
                                color:
                                  tx.type === "income" ? "#10B981" : "#EF4444",
                              }}
                            >
                              {tx.type === "income" ? "+" : "-"}
                              {balanceVisible ? formatCop(tx.amount) : "$ •••"}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                )}

                {activeTab === "accounts" && (
                  <ul className="mt-4 space-y-2.5">
                    {accounts.map((acc) => (
                      <li
                        key={acc.id}
                        className="flex items-center justify-between rounded-2xl border p-3"
                        style={{
                          backgroundColor: phoneTheme.card,
                          borderColor: phoneTheme.border,
                        }}
                      >
                        <div className="flex items-center gap-3">
                          <span
                            className="flex h-9 w-9 items-center justify-center rounded-xl text-xs font-bold"
                            style={{
                              backgroundColor: acc.badgeBg,
                              color: acc.badgeText,
                            }}
                          >
                            {acc.shortCode}
                          </span>
                          <div>
                            <div className="text-xs font-bold">{acc.name}</div>
                            <div
                              className="text-[10px]"
                              style={{ color: phoneTheme.muted }}
                            >
                              {acc.kind}
                            </div>
                          </div>
                        </div>
                        <span
                          className="tabular text-xs font-bold"
                          style={{
                            color: phoneDark ? "#FFFFFF" : phoneTheme.primary,
                          }}
                        >
                          {balanceVisible ? formatCop(acc.balance) : "$ •••••"}
                        </span>
                      </li>
                    ))}
                  </ul>
                )}

                {activeTab === "loans" && (
                  <ul className="mt-4 space-y-2.5">
                    {INITIAL_LOANS.map((loan) => {
                      const pct = Math.round((loan.paid / loan.principal) * 100);
                      return (
                        <li
                          key={loan.id}
                          className="rounded-2xl border p-3.5"
                          style={{
                            backgroundColor: phoneTheme.card,
                            borderColor: phoneTheme.border,
                          }}
                        >
                          <div className="flex items-center justify-between text-xs font-bold">
                            <span>{loan.name}</span>
                            <span className="tabular">{pct}%</span>
                          </div>
                          <div
                            className="mt-1 text-[11px]"
                            style={{ color: phoneTheme.muted }}
                          >
                            {loan.type === "lent"
                              ? locale === "es"
                                ? "Por cobrar"
                                : "Owed to you"
                              : locale === "es"
                                ? "Por pagar"
                                : "Payable"}{" "}
                            ·{" "}
                            {balanceVisible
                              ? `${formatCop(loan.paid)} / ${formatCop(loan.principal)}`
                              : "$ ••• / $ •••"}
                          </div>
                          <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-slate-500/20">
                            <div
                              className="h-full rounded-full"
                              style={{
                                width: `${pct}%`,
                                backgroundColor:
                                  loan.type === "lent" ? "#10B981" : "#6565FF",
                              }}
                            />
                          </div>
                        </li>
                      );
                    })}
                  </ul>
                )}

                {activeTab === "voice" && (
                  <div className="mt-4 space-y-3">
                    <div
                      className="rounded-2xl border p-3.5"
                      style={{
                        backgroundColor: phoneTheme.card,
                        borderColor: phoneTheme.border,
                      }}
                    >
                      <div className="flex items-center gap-2 text-xs font-bold">
                        <Mic
                          className="h-4 w-4"
                          style={{ color: phoneTheme.accent }}
                          aria-hidden="true"
                        />
                        <span>
                          {locale === "es"
                            ? "Registro por Voz (es_CO)"
                            : "Voice Parser (es_CO)"}
                        </span>
                      </div>
                      <p
                        className="mt-1.5 text-[11px] leading-relaxed"
                        style={{ color: phoneTheme.muted }}
                      >
                        {lastVoiceLog
                          ? `“${lastVoiceLog.utterance}”`
                          : locale === "es"
                            ? "Toca un comando de ejemplo para registrar un movimiento y actualizar el saldo."
                            : "Tap a sample utterance to parse a transaction and update balances live."}
                      </p>
                      <div className="mt-3 flex flex-col gap-1.5">
                        {VOICE_PRESETS.map((preset) => (
                          <button
                            key={preset.id}
                            type="button"
                            onClick={() => handleRunVoice(preset)}
                            className="tactile-btn cursor-pointer rounded-xl border px-2.5 py-2 text-left text-[11px] font-medium"
                            style={{
                              borderColor: phoneTheme.border,
                              backgroundColor: phoneTheme.bg,
                              color: phoneTheme.text,
                            }}
                          >
                            ▸ {preset.utterance}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Bottom Navigation Bar */}
              <div
                className="grid grid-cols-4 border-t py-2"
                style={{
                  backgroundColor: phoneTheme.card,
                  borderColor: phoneTheme.border,
                }}
                role="tablist"
                aria-label="MIB simulator views"
              >
                {(
                  [
                    { id: "home", label: content.tabs.home, Icon: Home },
                    { id: "accounts", label: content.tabs.accounts, Icon: Wallet },
                    { id: "loans", label: content.tabs.loans, Icon: Handshake },
                    { id: "voice", label: content.tabs.voice, Icon: Mic },
                  ] as const
                ).map(({ id, label, Icon }) => {
                  const active = activeTab === id;
                  return (
                    <button
                      key={id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setActiveTab(id)}
                      className="tactile-btn flex cursor-pointer flex-col items-center gap-0.5 py-1 text-[10px] font-semibold"
                      style={{
                        color: active
                          ? phoneDark
                            ? "#F472B6"
                            : "#0404E2"
                          : phoneTheme.muted,
                      }}
                    >
                      <Icon className="h-4 w-4" aria-hidden="true" />
                      <span>{label}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
