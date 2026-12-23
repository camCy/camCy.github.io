import { describe, expect, it } from "vitest";
import { PERSON_META, PORTFOLIO } from "../src/data/portfolio";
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
} from "../src/lib/mibSimulator";
import { buildJsonLdGraph } from "../src/lib/schema";

describe("Portfolio content hygiene", () => {
  it("reflects latest rust and mib-v3 branches and excludes discarded/stale items", () => {
    const serialized = JSON.stringify(PORTFOLIO);
    expect(serialized).toContain("Tauri 2");
    expect(serialized).toContain("dictation-core");
    expect(serialized).toContain("Kroko-ASR");
    expect(serialized).toContain("Expo 57");
    expect(serialized).toContain("MFA TOTP");
    expect(serialized).not.toMatch(/gitmate/i);
    expect(serialized).not.toMatch(/\b(junior|júnior|jr\.?)\b/i);
    expect(serialized).not.toContain("a24a5628a");
    // Ensure zero real bank brand names appear in the demo simulator
    const simSerialized = JSON.stringify({
      INITIAL_ACCOUNTS,
      INITIAL_TRANSACTIONS,
      DEMO_CREDIT_CARD,
      VOICE_SAMPLES,
    });
    expect(simSerialized).not.toMatch(/davivienda|nequi|bancolombia|\bnu\b|rappicard|pibank/i);
  });

  it("uses clean ASCII LinkedIn URL", () => {
    expect(PERSON_META.linkedinUrl).toBe(
      "https://www.linkedin.com/in/camilo-castaneda-yepes"
    );
  });
});

describe("MIB v3 demo simulator (generic fictional data)", () => {
  it("computes balances, flow summary, and credit card utilization", () => {
    expect(computeTotalBalance(INITIAL_ACCOUNTS)).toBe(4_150_000);
    expect(formatCop(4_150_000)).toContain("4.150.000");

    const flow = computeFlowSummary(INITIAL_TRANSACTIONS);
    expect(flow.incomePct + flow.expensePct).toBe(100);
    expect(cardUtilizationPct(DEMO_CREDIT_CARD)).toBe(23);
  });

  it("updates balances when applying a generic voice sample", () => {
    const lunch = VOICE_SAMPLES[0];
    const next = applyVoiceSample(INITIAL_ACCOUNTS, INITIAL_TRANSACTIONS, lunch);
    const wallet = next.accounts.find((a) => a.id === "billetera");
    expect(wallet?.balance).toBe(420_000 - 45_000);
    expect(next.transactions[0].accountName).toBe("Billetera");
  });
});

describe("JSON-LD graph", () => {
  it("includes Person, ProfilePage, and latest apps for EN and ES", () => {
    for (const locale of ["en", "es"] as const) {
      const graph = buildJsonLdGraph(locale);
      const names = graph["@graph"].map((n) => ("name" in n ? n.name : ""));
      expect(names).toContain("MIB v3");
      expect(names).toContain("Groq-Dictation (Rust + Tauri 2)");
      expect(names).toContain("Prosavis");
    }
  });
});
