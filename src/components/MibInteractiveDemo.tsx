import { useMemo, useState } from "react";
import {
  CreditCard,
  Eye,
  EyeOff,
  Home,
  Mic,
  Moon,
  RotateCcw,
  Sun,
  Wallet,
} from "lucide-react";
import type { Locale, PortfolioContent } from "../data/portfolio";
import {
  DEMO_CREDIT_CARD,
  INITIAL_ACCOUNTS,
  INITIAL_TRANSACTIONS,
  VOICE_SAMPLES,
  applyVoiceSample,
  cardUtilizationPct,
  computeFlowSummary,
  computeTotalBalance,
  formatCop,
  type DemoAccount,
  type DemoTransaction,
  type VoiceSample,
} from "../lib/mibSimulator";

interface Props {
  content: PortfolioContent["mib"];
  locale: Locale;
}

type Tab = "home" | "accounts" | "cards" | "voice";

export default function MibInteractiveDemo({ content, locale }: Props) {
  const [accounts, setAccounts] = useState<DemoAccount[]>(INITIAL_ACCOUNTS);
  const [transactions, setTransactions] =
    useState<DemoTransaction[]>(INITIAL_TRANSACTIONS);
  const [tab, setTab] = useState<Tab>("home");
  const [showBalance, setShowBalance] = useState(true);
  const [isDark, setIsDark] = useState(false);
  const [lastPhrase, setLastPhrase] = useState<string | null>(null);

  const total = useMemo(() => computeTotalBalance(accounts), [accounts]);
  const flow = useMemo(() => computeFlowSummary(transactions), [transactions]);
  const util = cardUtilizationPct(DEMO_CREDIT_CARD);

  // Exact tokens from MIB mib-v3/src/theme/tokens.ts
  const p = isDark
    ? {
        bg: "#000000",
        card: "#151412",
        raised: "#22201D",
        primary: "#9AB884",
        accent: "#82A86E",
        error: "#D4756D",
        text: "#F2EFEA",
        muted: "#AEA79E",
        border: "rgba(242, 239, 234, 0.12)",
        glass: "rgba(28, 27, 25, 0.72)",
      }
    : {
        bg: "#EAE6E3",
        card: "#F5F2EF",
        raised: "#E2DDD8",
        primary: "#4A593D",
        accent: "#2B663A",
        error: "#9E3B33",
        text: "#2B2520",
        muted: "#6D6358",
        border: "rgba(43, 37, 32, 0.11)",
        glass: "rgba(245, 242, 239, 0.78)",
      };

  const r = 26;
  const circ = 2 * Math.PI * r;
  const incomeDash = (flow.incomePct / 100) * circ;

  const triggerVoice = (sample: VoiceSample) => {
    const next = applyVoiceSample(accounts, transactions, sample);
    setAccounts(next.accounts);
    setTransactions(next.transactions);
    setLastPhrase(sample.phrase);
    setTab("home");
  };

  const reset = () => {
    setAccounts(INITIAL_ACCOUNTS);
    setTransactions(INITIAL_TRANSACTIONS);
    setLastPhrase(null);
  };

  return (
    <section id="mib" aria-labelledby="mib-heading" className="rule-t py-16 sm:py-24">
      <div className="mx-auto max-w-5xl px-5 sm:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          {/* Left Copy Column */}
          <div className="min-w-0 lg:col-span-6">
            <h2
              id="mib-heading"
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

            {/* Clean inline voice prompts (no heavy wrapper box) */}
            <div className="rule-t mt-8 pt-6">
              <div className="flex items-center justify-between gap-2">
                <span
                  className="text-xs font-medium"
                  style={{ color: "var(--muted)" }}
                >
                  {content.voiceLabel} · {content.demoNote}
                </span>
                <button
                  type="button"
                  onClick={reset}
                  className="pressable inline-flex cursor-pointer items-center gap-1 text-xs font-medium"
                  style={{ color: "var(--muted)" }}
                >
                  <RotateCcw className="h-3 w-3" aria-hidden="true" />
                  {content.resetLabel}
                </button>
              </div>

              <div className="mt-3 flex flex-wrap gap-2">
                {VOICE_SAMPLES.map((s) => (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => triggerVoice(s)}
                    className="pressable inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-medium"
                    style={{
                      borderColor: "var(--rule-strong)",
                      color: "var(--ink)",
                      backgroundColor: "var(--surface)",
                    }}
                  >
                    <Mic className="h-3 w-3" style={{ color: "var(--accent)" }} aria-hidden="true" />
                    {s.phrase}
                  </button>
                ))}
              </div>

              {lastPhrase && (
                <p
                  className="font-mono-label mt-3 text-[11px]"
                  style={{ color: "var(--accent)" }}
                >
                  ✓ {lastPhrase}
                </p>
              )}
            </div>
          </div>

          {/* Right Authentic MIB v3 Liquid Glass iPhone Mockup */}
          <div className="flex min-w-0 justify-center lg:col-span-6 lg:justify-end">
            <div
              className="relative w-full max-w-[318px] overflow-hidden rounded-[42px] border-[7px] shadow-[0_24px_60px_-20px_rgba(0,0,0,0.42)]"
              style={{
                borderColor: "#1f2022",
                backgroundColor: p.bg,
                color: p.text,
              }}
              aria-label="MIB v3 interactive simulator"
            >
              {/* Subtle iOS top status / dynamic island */}
              <div className="flex items-center justify-between px-6 pt-3 pb-1 text-[10px] font-semibold">
                <span className="tabular">9:41</span>
                <span className="h-4 w-16 rounded-full bg-black/90" aria-hidden="true" />
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => setShowBalance((v) => !v)}
                    className="pressable inline-flex h-6 w-6 cursor-pointer items-center justify-center rounded-full"
                    style={{ backgroundColor: p.raised, color: p.text }}
                    aria-label={locale === "es" ? "Ocultar o mostrar saldos" : "Toggle balance visibility"}
                  >
                    {showBalance ? <Eye className="h-3 w-3" /> : <EyeOff className="h-3 w-3" />}
                  </button>
                  <button
                    type="button"
                    onClick={() => setIsDark((d) => !d)}
                    className="pressable inline-flex h-6 w-6 cursor-pointer items-center justify-center rounded-full"
                    style={{ backgroundColor: p.raised, color: p.text }}
                    aria-label={locale === "es" ? "Tema interno de MIB" : "Toggle MIB theme"}
                  >
                    {isDark ? <Sun className="h-3 w-3" /> : <Moon className="h-3 w-3" />}
                  </button>
                </div>
              </div>

              {/* Screen Body */}
              <div className="min-h-[415px] px-4 pt-3 pb-20">
                <div className="flex items-baseline justify-between">
                  <span className="text-xs font-medium" style={{ color: p.muted }}>
                    MIB v3
                  </span>
                  <span className="text-[10px]" style={{ color: p.muted }}>
                    {locale === "es" ? "Datos ficticios" : "Fictional data"}
                  </span>
                </div>

                {/* Large Balance Figure (matches MIB v3 largeTitle + tabularNums) */}
                <div className="tabular mt-1 text-[30px] font-bold leading-tight tracking-tight">
                  {showBalance ? formatCop(total) : "$ •••••••••"}
                </div>

                {tab === "home" && (
                  <div className="mt-4 space-y-3">
                    <div
                      className="flex items-center gap-4 rounded-[20px] p-3.5"
                      style={{
                        backgroundColor: p.card,
                        border: `1px solid ${p.border}`,
                      }}
                    >
                      <svg width="68" height="68" viewBox="0 0 68 68" className="-rotate-90 shrink-0" role="img" aria-label="Income vs expense summary">
                        <circle cx="34" cy="34" r={r} fill="none" stroke={p.error} strokeWidth="8" />
                        <circle
                          cx="34"
                          cy="34"
                          r={r}
                          fill="none"
                          stroke={p.accent}
                          strokeWidth="8"
                          strokeDasharray={`${incomeDash} ${circ}`}
                        />
                      </svg>
                      <div className="min-w-0 flex-1 space-y-1 text-xs">
                        <div className="flex justify-between">
                          <span style={{ color: p.muted }}>{locale === "es" ? "Ingresos" : "Income"}</span>
                          <span className="tabular font-semibold" style={{ color: p.accent }}>{flow.incomePct}%</span>
                        </div>
                        <div className="flex justify-between">
                          <span style={{ color: p.muted }}>{locale === "es" ? "Egresos" : "Expenses"}</span>
                          <span className="tabular font-semibold" style={{ color: p.error }}>{flow.expensePct}%</span>
                        </div>
                      </div>
                    </div>

                    <div
                      className="rounded-[20px] p-3.5"
                      style={{
                        backgroundColor: p.card,
                        border: `1px solid ${p.border}`,
                      }}
                    >
                      <div className="mb-2 text-[11px] font-semibold" style={{ color: p.muted }}>
                        {locale === "es" ? "Movimientos" : "Recent"}
                      </div>
                      <ul className="space-y-2.5">
                        {transactions.slice(0, 3).map((tx) => (
                          <li key={tx.id} className="flex items-center justify-between text-xs">
                            <div className="min-w-0">
                              <div className="truncate font-medium">{tx.description}</div>
                              <div className="text-[10px]" style={{ color: p.muted }}>
                                {tx.accountName} · {tx.dateLabel}
                              </div>
                            </div>
                            <span
                              className="tabular shrink-0 font-semibold"
                              style={{ color: tx.type === "income" ? p.accent : p.error }}
                            >
                              {tx.type === "income" ? "+" : "-"}
                              {showBalance ? formatCop(tx.amount) : "$ •••"}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                )}

                {tab === "accounts" && (
                  <ul className="mt-4 space-y-2">
                    {accounts.map((acc) => (
                      <li
                        key={acc.id}
                        className="flex items-center justify-between rounded-[18px] px-3.5 py-3"
                        style={{
                          backgroundColor: p.card,
                          border: `1px solid ${p.border}`,
                        }}
                      >
                        <div className="flex items-center gap-3">
                          <span
                            className="flex h-8 w-8 items-center justify-center rounded-xl text-xs font-bold"
                            style={{ backgroundColor: p.raised, color: p.primary }}
                          >
                            {acc.monogram}
                          </span>
                          <div>
                            <div className="text-xs font-semibold">{acc.name}</div>
                            <div className="text-[10px]" style={{ color: p.muted }}>
                              {acc.kind}
                            </div>
                          </div>
                        </div>
                        <span className="tabular text-xs font-semibold">
                          {showBalance ? formatCop(acc.balance) : "$ •••••"}
                        </span>
                      </li>
                    ))}
                  </ul>
                )}

                {tab === "cards" && (
                  <div className="mt-4 space-y-3">
                    <div
                      className="rounded-[20px] p-4"
                      style={{
                        backgroundColor: p.card,
                        border: `1px solid ${p.border}`,
                      }}
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-semibold">{DEMO_CREDIT_CARD.name}</span>
                        <span className="tabular text-[11px]" style={{ color: p.muted }}>
                          {util}% {locale === "es" ? "uso" : "used"}
                        </span>
                      </div>
                      <div className="tabular mt-2 text-xl font-bold">
                        {showBalance ? formatCop(DEMO_CREDIT_CARD.debt) : "$ •••••"}
                      </div>
                      <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full" style={{ backgroundColor: p.raised }}>
                        <div className="h-full rounded-full" style={{ width: `${util}%`, backgroundColor: p.primary }} />
                      </div>
                      <div className="mt-2 flex justify-between text-[10px]" style={{ color: p.muted }}>
                        <span>{locale === "es" ? "Cupo" : "Limit"}: {showBalance ? formatCop(DEMO_CREDIT_CARD.creditLimit) : "•••"}</span>
                        <span style={{ color: p.accent }}>Cashback: {showBalance ? formatCop(DEMO_CREDIT_CARD.cashbackAvailable) : "•••"}</span>
                      </div>
                    </div>

                    <div
                      className="rounded-[20px] p-3.5"
                      style={{
                        backgroundColor: p.card,
                        border: `1px solid ${p.border}`,
                      }}
                    >
                      <div className="mb-2 text-[11px] font-semibold" style={{ color: p.muted }}>
                        {locale === "es" ? "Cuotas activas" : "Active installments"}
                      </div>
                      <ul className="space-y-2 text-xs">
                        {DEMO_CREDIT_CARD.installments.map((inst) => (
                          <li key={inst.label} className="flex items-center justify-between">
                            <span>
                              {inst.label} <span style={{ color: p.muted }}>({inst.current}/{inst.total})</span>
                            </span>
                            <span className="tabular font-medium">
                              {showBalance ? formatCop(inst.monthly) : "•••"}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                )}

                {tab === "voice" && (
                  <div className="mt-4 space-y-2.5">
                    <p className="text-xs" style={{ color: p.muted }}>
                      {locale === "es"
                        ? "Mantén para hablar · Groq / Gemini"
                        : "Hold-to-talk · Groq / Gemini"}
                    </p>
                    {VOICE_SAMPLES.map((s) => (
                      <button
                        key={s.id}
                        type="button"
                        onClick={() => triggerVoice(s)}
                        className="pressable w-full cursor-pointer rounded-[16px] px-3.5 py-2.5 text-left text-xs font-medium"
                        style={{
                          backgroundColor: p.card,
                          border: `1px solid ${p.border}`,
                          color: p.text,
                        }}
                      >
                        ▸ {s.phrase}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Floating Translucent Liquid Glass Tab Bar (mirrors mib-v3 GlassTabBar) */}
              <div
                role="tablist"
                aria-label="MIB v3 tabs"
                className="absolute right-4 bottom-3 left-4 grid grid-cols-4 rounded-full p-1 backdrop-blur-xl"
                style={{
                  backgroundColor: p.glass,
                  border: `1px solid ${p.border}`,
                  boxShadow: "0 8px 24px -8px rgba(0,0,0,0.28)",
                }}
              >
                {(
                  [
                    { id: "home", label: content.tabs.home, Icon: Home },
                    { id: "accounts", label: content.tabs.accounts, Icon: Wallet },
                    { id: "cards", label: content.tabs.cards, Icon: CreditCard },
                    { id: "voice", label: content.tabs.voice, Icon: Mic },
                  ] as const
                ).map(({ id, label, Icon }) => {
                  const active = tab === id;
                  return (
                    <button
                      key={id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setTab(id)}
                      className="pressable flex cursor-pointer flex-col items-center gap-0.5 rounded-full py-1.5 text-[9px] font-semibold"
                      style={{
                        backgroundColor: active ? p.raised : "transparent",
                        color: active ? p.primary : p.muted,
                      }}
                    >
                      <Icon className="h-3.5 w-3.5" aria-hidden="true" />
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
