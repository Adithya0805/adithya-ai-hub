export interface LoanInput {
  principal: number;
  annualRatePct: number;
  tenureMonths: number;
}

export interface YearlyAmortizationRow {
  year: number;
  principalPaid: number;
  interestPaid: number;
  endingBalance: number;
}

export interface LoanEmiResult {
  monthlyEmi: number;
  totalPayable: number;
  totalInterest: number;
  principalPct: number;
  interestPct: number;
  yearlySchedule: YearlyAmortizationRow[];
}

export interface SplitParticipant {
  id: string;
  name: string;
  paid: number;
}

export interface SplitBalanceRow {
  id: string;
  name: string;
  paid: number;
  share: number;
  net: number;
}

export interface SettlementTransfer {
  from: string;
  to: string;
  amount: number;
}

export interface BillSplitResult {
  total: number;
  perPerson: number;
  balances: SplitBalanceRow[];
  transfers: SettlementTransfer[];
}

export function formatINR(amount: number): string {
  const safe = Number.isFinite(amount) ? Math.round(amount) : 0;
  return `₹${safe.toLocaleString("en-IN")}`;
}

export function calculateLoanEmi(input: LoanInput): LoanEmiResult {
  const principal = Math.max(0, Number(input.principal) || 0);
  const annualRatePct = Math.max(0, Number(input.annualRatePct) || 0);
  const tenureMonths = Math.max(0, Math.round(Number(input.tenureMonths) || 0));

  if (principal === 0 || tenureMonths === 0) {
    return {
      monthlyEmi: 0,
      totalPayable: 0,
      totalInterest: 0,
      principalPct: 0,
      interestPct: 0,
      yearlySchedule: [],
    };
  }

  const monthlyRate = annualRatePct / 12 / 100;
  const monthlyEmi =
    monthlyRate === 0
      ? principal / tenureMonths
      : (principal * monthlyRate * Math.pow(1 + monthlyRate, tenureMonths)) /
        (Math.pow(1 + monthlyRate, tenureMonths) - 1);

  const totalPayable = monthlyEmi * tenureMonths;
  const totalInterest = Math.max(0, totalPayable - principal);
  const principalPct = totalPayable > 0 ? Math.round((principal / totalPayable) * 100) : 0;
  const interestPct = totalPayable > 0 ? Math.max(0, 100 - principalPct) : 0;

  // Build concise year-by-year breakdown
  const yearlySchedule: YearlyAmortizationRow[] = [];
  let balance = principal;
  let yearPrincipal = 0;
  let yearInterest = 0;

  for (let m = 1; m <= tenureMonths; m++) {
    const interest = balance * monthlyRate;
    const principalPart = Math.min(balance, Math.max(0, monthlyEmi - interest));
    balance = Math.max(0, balance - principalPart);
    yearPrincipal += principalPart;
    yearInterest += interest;

    if (m % 12 === 0 || m === tenureMonths) {
      yearlySchedule.push({
        year: Math.ceil(m / 12),
        principalPaid: Math.round(yearPrincipal),
        interestPaid: Math.round(yearInterest),
        endingBalance: Math.round(balance),
      });
      yearPrincipal = 0;
      yearInterest = 0;
    }
  }

  return {
    monthlyEmi: Math.round(monthlyEmi),
    totalPayable: Math.round(totalPayable),
    totalInterest: Math.round(totalInterest),
    principalPct,
    interestPct,
    yearlySchedule,
  };
}

export function calculateBillSplit(participants: SplitParticipant[]): BillSplitResult {
  const valid = participants
    .map((p) => ({
      id: p.id,
      name: p.name.trim(),
      paid: Math.max(0, Number(p.paid) || 0),
    }))
    .filter((p) => p.name.length > 0);

  if (valid.length === 0) {
    return { total: 0, perPerson: 0, balances: [], transfers: [] };
  }

  const total = valid.reduce((sum, p) => sum + p.paid, 0);
  const perPerson = total / valid.length;

  const balances: SplitBalanceRow[] = valid.map((p) => ({
    id: p.id,
    name: p.name,
    paid: Math.round(p.paid * 100) / 100,
    share: Math.round(perPerson * 100) / 100,
    net: Math.round((p.paid - perPerson) * 100) / 100,
  }));

  // Greedy minimal-transfer settlement
  const debtors = balances
    .filter((b) => b.net < -0.01)
    .map((b) => ({ name: b.name, amount: -b.net }))
    .sort((a, b) => b.amount - a.amount);

  const creditors = balances
    .filter((b) => b.net > 0.01)
    .map((b) => ({ name: b.name, amount: b.net }))
    .sort((a, b) => b.amount - a.amount);

  const transfers: SettlementTransfer[] = [];
  let i = 0;
  let j = 0;

  while (i < debtors.length && j < creditors.length) {
    const settle = Math.min(debtors[i].amount, creditors[j].amount);
    if (settle >= 0.5) {
      transfers.push({
        from: debtors[i].name,
        to: creditors[j].name,
        amount: Math.round(settle),
      });
    }
    debtors[i].amount -= settle;
    creditors[j].amount -= settle;
    if (debtors[i].amount <= 0.01) i++;
    if (creditors[j].amount <= 0.01) j++;
  }

  return {
    total: Math.round(total * 100) / 100,
    perPerson: Math.round(perPerson * 100) / 100,
    balances,
    transfers,
  };
}

export function formatSplitSummaryText(title: string, split: BillSplitResult): string {
  const heading = title.trim() || "Expense Split Summary";
  if (split.balances.length === 0) return "";

  const lines = [
    `${heading}`,
    `Total: ${formatINR(split.total)} (${split.balances.length} people · ${formatINR(split.perPerson)} each)`,
    "",
  ];

  if (split.transfers.length === 0) {
    lines.push("Everyone is already settled up.");
  } else {
    lines.push("Settlements:");
    for (const t of split.transfers) {
      lines.push(`• ${t.from} pays ${t.to} ${formatINR(t.amount)}`);
    }
  }

  return lines.join("\n");
}
