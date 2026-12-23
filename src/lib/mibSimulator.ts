export interface DemoAccount {
  id: string;
  name: string;
  kind: "Banco" | "Billetera" | "Efectivo";
  balance: number;
  monogram: string;
}

export interface DemoTransaction {
  id: string;
  accountId: string;
  accountName: string;
  type: "income" | "expense";
  amount: number;
  description: string;
  dateLabel: string;
}

export interface DemoCreditCard {
  name: string;
  creditLimit: number;
  debt: number;
  cashbackAvailable: number;
  installments: Array<{ label: string; current: number; total: number; monthly: number }>;
}

export interface VoiceSample {
  id: string;
  phrase: string;
  type: "income" | "expense";
  amount: number;
  accountId: string;
  accountName: string;
  description: string;
}

/** Strictly generic fictional accounts — zero real bank names or personal data. */
export const INITIAL_ACCOUNTS: DemoAccount[] = [
  { id: "banco", name: "Banco", kind: "Banco", balance: 2_400_000, monogram: "B" },
  { id: "ahorros", name: "Ahorros", kind: "Banco", balance: 1_150_000, monogram: "A" },
  { id: "billetera", name: "Billetera", kind: "Billetera", balance: 420_000, monogram: "W" },
  { id: "efectivo", name: "Efectivo", kind: "Efectivo", balance: 180_000, monogram: "$" },
];

export const INITIAL_TRANSACTIONS: DemoTransaction[] = [
  {
    id: "t1",
    accountId: "banco",
    accountName: "Banco",
    type: "income",
    amount: 3_000_000,
    description: "Ingreso mensual",
    dateLabel: "15 Dic",
  },
  {
    id: "t2",
    accountId: "billetera",
    accountName: "Billetera",
    type: "expense",
    amount: 640_000,
    description: "Mercado",
    dateLabel: "17 Dic",
  },
  {
    id: "t3",
    accountId: "efectivo",
    accountName: "Efectivo",
    type: "expense",
    amount: 120_000,
    description: "Transporte",
    dateLabel: "19 Dic",
  },
];

export const DEMO_CREDIT_CARD: DemoCreditCard = {
  name: "Tarjeta",
  creditLimit: 4_000_000,
  debt: 920_000,
  cashbackAvailable: 34_500,
  installments: [
    { label: "Monitor", current: 3, total: 6, monthly: 180_000 },
    { label: "Suscripción anual", current: 2, total: 12, monthly: 45_000 },
  ],
};

export const VOICE_SAMPLES: VoiceSample[] = [
  {
    id: "lunch",
    phrase: "Gasté 45 mil en almuerzo con Billetera",
    type: "expense",
    amount: 45_000,
    accountId: "billetera",
    accountName: "Billetera",
    description: "Almuerzo",
  },
  {
    id: "income",
    phrase: "Recibí 350 mil en Banco",
    type: "income",
    amount: 350_000,
    accountId: "banco",
    accountName: "Banco",
    description: "Ingreso extra",
  },
  {
    id: "coffee",
    phrase: "Pagué 18 mil en efectivo",
    type: "expense",
    amount: 18_000,
    accountId: "efectivo",
    accountName: "Efectivo",
    description: "Café",
  },
];

export function formatCop(value: number): string {
  return `$ ${new Intl.NumberFormat("es-CO", {
    maximumFractionDigits: 0,
  }).format(Math.round(value))}`;
}

export function computeTotalBalance(accounts: DemoAccount[]): number {
  return accounts.reduce((sum, a) => sum + a.balance, 0);
}

export function computeFlowSummary(transactions: DemoTransaction[]): {
  income: number;
  expense: number;
  incomePct: number;
  expensePct: number;
} {
  let income = 0;
  let expense = 0;
  for (const tx of transactions) {
    if (tx.type === "income") income += tx.amount;
    else expense += tx.amount;
  }
  const total = income + expense;
  if (total === 0) {
    return { income: 0, expense: 0, incomePct: 50, expensePct: 50 };
  }
  const incomePct = Math.round((income / total) * 100);
  return { income, expense, incomePct, expensePct: 100 - incomePct };
}

export function applyVoiceSample(
  accounts: DemoAccount[],
  transactions: DemoTransaction[],
  sample: VoiceSample
): { accounts: DemoAccount[]; transactions: DemoTransaction[] } {
  const delta = sample.type === "income" ? sample.amount : -sample.amount;
  return {
    accounts: accounts.map((acc) =>
      acc.id === sample.accountId
        ? { ...acc, balance: Math.max(0, acc.balance + delta) }
        : acc
    ),
    transactions: [
      {
        id: `tx-${Date.now()}-${sample.id}`,
        accountId: sample.accountId,
        accountName: sample.accountName,
        type: sample.type,
        amount: sample.amount,
        description: sample.description,
        dateLabel: "Hoy",
      },
      ...transactions,
    ],
  };
}

export function cardUtilizationPct(card: DemoCreditCard): number {
  if (card.creditLimit <= 0) return 0;
  return Math.round((card.debt / card.creditLimit) * 100);
}
