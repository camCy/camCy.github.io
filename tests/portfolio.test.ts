import { describe, expect, it } from "vitest";
import { PERSON_META, PORTFOLIO } from "../src/data/portfolio";
import {
  INITIAL_ACCOUNTS,
  INITIAL_TRANSACTIONS,
  VOICE_PRESETS,
  applyVoicePreset,
  computeFlowSummary,
  computeTotalBalance,
  formatCop,
} from "../src/lib/mibSimulator";
import { buildJsonLdGraph } from "../src/lib/schema";

describe("Bilingual portfolio data integrity", () => {
  it("maintains strict EN/ES parity across all 5 curated projects and experience items", () => {
    expect(PORTFOLIO.en.prosavis.layers).toHaveLength(4);
    expect(PORTFOLIO.es.prosavis.layers).toHaveLength(4);
    expect(PORTFOLIO.en.prosavis.screens).toHaveLength(3);
    expect(PORTFOLIO.es.prosavis.screens).toHaveLength(3);
    expect(PORTFOLIO.en.projectsSection.items).toHaveLength(3);
    expect(PORTFOLIO.es.projectsSection.items).toHaveLength(3);
    expect(PORTFOLIO.en.experienceSection.items).toHaveLength(3);
    expect(PORTFOLIO.es.experienceSection.items).toHaveLength(3);
  });

  it("excludes discarded repos and any junior/jr terminology", () => {
    const serialized = JSON.stringify(PORTFOLIO);
    expect(serialized).not.toMatch(/gitmate/i);
    expect(serialized).not.toMatch(/\b(junior|júnior|jr\.?)\b/i);
    expect(serialized).not.toContain("a24a5628a");
  });

  it("uses clean ASCII LinkedIn URL and places engineering degree first", () => {
    expect(PERSON_META.linkedinUrl).toBe(
      "https://www.linkedin.com/in/camilo-castaneda-yepes"
    );
    expect(PORTFOLIO.en.hero.degreeBadge).toContain("Systems & Telecommunications");
    expect(PORTFOLIO.es.hero.degreeBadge).toContain(
      "Ingeniero de Sistemas y Telecomunicaciones"
    );
  });
});

describe("MIB interactive simulator (100% fictional data)", () => {
  it("computes total balance and flow percentages deterministically", () => {
    const total = computeTotalBalance(INITIAL_ACCOUNTS);
    expect(total).toBe(3_920_000);
    expect(formatCop(total)).toContain("3.920.000");

    const flow = computeFlowSummary(INITIAL_TRANSACTIONS);
    expect(flow.incomePercent + flow.expensePercent).toBe(100);
    expect(flow.income).toBe(3_200_000);
    expect(flow.expense).toBe(965_000);
  });

  it("applies voice expense with Groq primary engine and updates account balance", () => {
    const lunch = VOICE_PRESETS[0];
    const result = applyVoicePreset(
      INITIAL_ACCOUNTS,
      INITIAL_TRANSACTIONS,
      lunch,
      false
    );
    expect(result.engine).toBe("Groq (Llama 3.3)");
    expect(result.jsonPayload.engine).toBe("groq-primary");
    const nequi = result.accounts.find((a) => a.id === "nequi");
    expect(nequi?.balance).toBe(360_000 - 45_000);
    expect(result.transactions[0].description).toBe("Almuerzo");
  });

  it("falls back to Gemini 2.0 Flash when Groq fallback mode is toggled", () => {
    const freelance = VOICE_PRESETS[1];
    const result = applyVoicePreset(
      INITIAL_ACCOUNTS,
      INITIAL_TRANSACTIONS,
      freelance,
      true
    );
    expect(result.engine).toBe("Gemini 2.0 Flash (Fallback)");
    expect(result.jsonPayload.engine).toBe("gemini-2.0-flash");
    const davivienda = result.accounts.find((a) => a.id === "davivienda");
    expect(davivienda?.balance).toBe(2_450_000 + 420_000);
  });
});

describe("Schema.org JSON-LD generation", () => {
  it("emits valid Person, ProfilePage, and Software graph entries for EN and ES", () => {
    for (const locale of ["en", "es"] as const) {
      const graph = buildJsonLdGraph(locale);
      expect(graph["@context"]).toBe("https://schema.org");
      const types = graph["@graph"].map((node) => node["@type"]);
      expect(types).toContain("Person");
      expect(types).toContain("ProfilePage");
      expect(types).toContain("SoftwareApplication");
      expect(types).toContain("SoftwareSourceCode");
    }
  });
});
