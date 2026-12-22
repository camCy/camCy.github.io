export interface DemoAccount {
  id: string;
  name: string;
  kind: "Banco" | "Billetera" | "Efectivo";
  balance: number;
  badgeBg: string;
  badgeText: string;
  shortCode: string;
}

export interface DemoTransaction {
  id: string;
  accountId: string;
  accountName: string;
  type: "income" | "expense" | "transfer";
  amount: number;
  description: string;
  dateLabel: string;
  providerUsed?: "Groq (Llama 3.3)" | "Gemini 2.0 Flash (Fallback)";
}

export interface DemoLoan {
  id: string;
  name: string;
  type: "lent" | "borrowed";
  principal: number;
  paid: number;
  status: "active" | "settled";
}

export interface VoicePreset {
  id: string;
  utterance: string;
  parsed: {
    type: "income" | "expense";
    amount: number;
    accountId: string;
    accountName: string;
    description: string;
  };
}

/** 100% FICTIONAL sample records for the interactive MIB showcase. */
export const INITIAL_ACCOUNTS: DemoAccount[] = [
  {
    id: "davivienda",
    name: "Davivienda",
    kind: "Banco",
    balance: 2_450_000,
    badgeBg: "#DC2626",
    badgeText: "#FFFFFF",
    shortCode: "DV",
  },
  {
    id: "nu",
    name: "Nu",
    kind: "Banco",
    balance: 890_000,
    badgeBg: "#820AD1",
    badgeText: "#FFFFFF",
    shortCode: "nu",
  },
  {
    id: "nequi",
    name: "Nequi",
    kind: "Billetera",
    balance: 360_000,
    badgeBg: "#1E1B4B",
    badgeText: "#F472B6",
    shortCode: "NQ",
  },
  {
    id: "efectivo",
    name: "Efectivo",
    kind: "Efectivo",
    balance: 220_000,
    badgeBg: "#10B981",
    badgeText: "#FFFFFF",
    shortCode: "$",
  },
];

export const INITIAL_TRANSACTIONS: DemoTransaction[] = [
  {
    id: "tx-1",
    accountId: "davivienda",
    accountName: "Davivienda",
    type: "income",
    amount: 3_200_000,
    description: "Honorarios demo",
    dateLabel: "15 Dic",
  },
  {
    id: "tx-2",
    accountId: "nu",
    accountName: "Nu",
    type: "expense",
    amount: 780_000,
    description: "Mercado mensual",
    dateLabel: "17 Dic",
  },
  {
    id: "tx-3",
    accountId: "nequi",
    accountName: "Nequi",
    type: "expense",
    amount: 185_000,
    description: "Internet y servicios",
    dateLabel: "19 Dic",
  },
];

export const INITIAL_LOANS: DemoLoan[] = [
  {
    id: "loan-1",
    name: "Préstamo a Mateo (Demo)",
    type: "lent",
    principal: 400_000,
    paid: 250_000,
    status: "active",
  },
  {
    id: "loan-2",
    name: "Cuota Monitor (Demo)",
    type: "borrowed",
    principal: 600_000,
    paid: 450_000,
    status: "active",
  },
];

export const VOICE_PRESETS: VoicePreset[] = [
  {
    id: "lunch",
    utterance: "Gasté 45 mil en almuerzo con Nequi",
    parsed: {
      type: "expense",
      amount: 45_000,
      accountId: "nequi",
      accountName: "Nequi",
      description: "Almuerzo",
    },
  },
  {
    id: "freelance",
    utterance: "Recibí 420 mil por asesoría en Davivienda",
    parsed: {
      type: "income",
      amount: 420_000,
      accountId: "davivienda",
      accountName: "Davivienda",
      description: "Asesoría técnica",
    },
  },
  {
    id: "transport",
    utterance: "Pagué 65 mil de transporte desde Nu",
    parsed: {
      type: "expense",
      amount: 65_000,
      accountId: "nu",
      accountName: "Nu",
      description: "Transporte",
    },
  },
];

export function formatCop(value: number): string {
  return `$ ${new Intl.NumberFormat("es-CO", {
    maximumFractionDigits: 0,
  }).format(Math.round(value))}`;
}

export function computeTotalBalance(accounts: DemoAccount[]): number {
  return accounts.reduce((acc, item) => acc + item.balance, 0);
}

export function computeFlowSummary(transactions: DemoTransaction[]): {
  income: number;
  expense: number;
  incomePercent: number;
  expensePercent: number;
} {
  let income = 0;
  let expense = 0;
  for (const tx of transactions) {
    if (tx.type === "income") income += tx.amount;
    if (tx.type === "expense") expense += tx.amount;
  }
  const total = income + expense;
  if (total === 0) {
    return { income: 0, expense: 0, incomePercent: 50, expensePercent: 50 };
  }
  const incomePercent = Math.round((income / total) * 100);
  return {
    income,
    expense,
    incomePercent,
    expensePercent: 100 - incomePercent,
  };
}

export function applyVoicePreset(
  accounts: DemoAccount[],
  transactions: DemoTransaction[],
  preset: VoicePreset,
  simulateFallback: boolean
): {
  accounts: DemoAccount[];
  transactions: DemoTransaction[];
  engine: "Groq (Llama 3.3)" | "Gemini 2.0 Flash (Fallback)";
  latencyMs: number;
  jsonPayload: Record<string, string | number>;
} {
  const delta =
    preset.parsed.type === "income" ? preset.parsed.amount : -preset.parsed.amount;

  const nextAccounts = accounts.map((acc) =>
    acc.id === preset.parsed.accountId
      ? { ...acc, balance: Math.max(0, acc.balance + delta) }
      : acc
  );

  const engine = simulateFallback
    ? "Gemini 2.0 Flash (Fallback)"
    : "Groq (Llama 3.3)";

  const nextTx: DemoTransaction = {
    id: `tx-voice-${Date.now()}-${preset.id}`,
    accountId: preset.parsed.accountId,
    accountName: preset.parsed.accountName,
    type: preset.parsed.type,
    amount: preset.parsed.amount,
    description: preset.parsed.description,
    dateLabel: "Hoy",
    providerUsed: engine,
  };

  return {
    accounts: nextAccounts,
    transactions: [nextTx, ...transactions],
    engine,
    latencyMs: simulateFallback ? 410 : 145,
    jsonPayload: {
      engine: simulateFallback ? "gemini-2.0-flash" : "groq-primary",
      locale: "es_CO",
      type: preset.parsed.type,
      amount_cop: preset.parsed.amount,
      account: preset.parsed.accountName,
      description: preset.parsed.description,
    },
  };
}
