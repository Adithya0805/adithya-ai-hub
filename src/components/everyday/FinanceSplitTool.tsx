import { useMemo, useState } from "react";
import { ArrowUpRight, Check, Copy, Plus, Trash2 } from "lucide-react";
import {
  calculateBillSplit,
  calculateLoanEmi,
  formatINR,
  formatSplitSummaryText,
  type SplitParticipant,
} from "@/lib/everydayFinance";
import { useStudioModals } from "@/components/StudioModalContext";

const INITIAL_PARTICIPANTS: SplitParticipant[] = [
  { id: "p1", name: "Arjun", paid: 2400 },
  { id: "p2", name: "Divya", paid: 900 },
  { id: "p3", name: "Karthik", paid: 300 },
];

export function FinanceSplitTool() {
  const { openInquiry } = useStudioModals();
  const [mode, setMode] = useState<"emi" | "split">("emi");

  // EMI state
  const [principal, setPrincipal] = useState(500000);
  const [annualRatePct, setAnnualRatePct] = useState(9.5);
  const [tenureYears, setTenureYears] = useState(5);

  // Split state
  const [splitTitle, setSplitTitle] = useState("Weekend Trip Expenses");
  const [participants, setParticipants] = useState<SplitParticipant[]>(INITIAL_PARTICIPANTS);
  const [copiedSplit, setCopiedSplit] = useState(false);

  const emiResult = useMemo(
    () =>
      calculateLoanEmi({
        principal,
        annualRatePct,
        tenureMonths: Math.round(tenureYears * 12),
      }),
    [principal, annualRatePct, tenureYears]
  );

  const splitResult = useMemo(() => calculateBillSplit(participants), [participants]);

  const updateParticipant = (id: string, field: "name" | "paid", value: string) => {
    setParticipants((prev) =>
      prev.map((p) =>
        p.id === id
          ? {
              ...p,
              [field]: field === "paid" ? Math.max(0, Number(value) || 0) : value,
            }
          : p
      )
    );
  };

  const addParticipant = () => {
    setParticipants((prev) => [
      ...prev,
      { id: `p-${Date.now()}`, name: "", paid: 0 },
    ]);
  };

  const removeParticipant = (id: string) => {
    setParticipants((prev) => (prev.length > 2 ? prev.filter((p) => p.id !== id) : prev));
  };

  const handleCopySplit = async () => {
    const text = formatSplitSummaryText(splitTitle, splitResult);
    if (!text) return;
    try {
      await navigator.clipboard.writeText(text);
      setCopiedSplit(true);
      window.setTimeout(() => setCopiedSplit(false), 1800);
    } catch {
      setCopiedSplit(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h3 className="font-display text-xl font-semibold text-[#F4F6FA]">
            Loan EMI Planner &amp; Group Bill Splitter
          </h3>
          <p className="mt-1 text-sm text-[#9AA3B5]">
            Exact reducing-balance loan math and instant minimal-transfer group settlements with
            zero signup.
          </p>
        </div>

        <div
          role="group"
          aria-label="Finance utility mode"
          className="inline-flex self-start rounded-lg border border-white/[0.1] bg-[#050608] p-0.5 sm:self-auto"
        >
          <button
            type="button"
            aria-pressed={mode === "emi"}
            onClick={() => setMode("emi")}
            className={`min-h-[40px] whitespace-nowrap rounded-md px-4 text-xs font-medium transition-colors ${
              mode === "emi"
                ? "bg-[#2563EB] text-[#F4F6FA]"
                : "text-[#9AA3B5] hover:text-[#F4F6FA]"
            }`}
          >
            Loan EMI
          </button>
          <button
            type="button"
            aria-pressed={mode === "split"}
            onClick={() => setMode("split")}
            className={`min-h-[40px] whitespace-nowrap rounded-md px-4 text-xs font-medium transition-colors ${
              mode === "split"
                ? "bg-[#2563EB] text-[#F4F6FA]"
                : "text-[#9AA3B5] hover:text-[#F4F6FA]"
            }`}
          >
            Bill Splitter
          </button>
        </div>
      </div>

      {mode === "emi" ? (
        <div className="grid gap-8 border-t border-white/[0.08] pt-6 lg:grid-cols-12">
          {/* Controls */}
          <div className="space-y-6 lg:col-span-5">
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => {
                  setPrincipal(150000);
                  setAnnualRatePct(11.5);
                  setTenureYears(3);
                }}
                className="min-h-[36px] rounded-lg border border-white/[0.1] bg-[#050608] px-3 text-xs text-[#D0D7E3] hover:border-[#3B82F6]"
              >
                Bike Loan
              </button>
              <button
                type="button"
                onClick={() => {
                  setPrincipal(500000);
                  setAnnualRatePct(9.5);
                  setTenureYears(5);
                }}
                className="min-h-[36px] rounded-lg border border-white/[0.1] bg-[#050608] px-3 text-xs text-[#D0D7E3] hover:border-[#3B82F6]"
              >
                Personal Loan
              </button>
              <button
                type="button"
                onClick={() => {
                  setPrincipal(3500000);
                  setAnnualRatePct(8.6);
                  setTenureYears(20);
                }}
                className="min-h-[36px] rounded-lg border border-white/[0.1] bg-[#050608] px-3 text-xs text-[#D0D7E3] hover:border-[#3B82F6]"
              >
                Home Loan
              </button>
            </div>

            <div>
              <div className="flex items-center justify-between">
                <label htmlFor="emi-principal" className="text-xs font-medium text-[#D0D7E3]">
                  Loan Amount (₹)
                </label>
                <span className="font-mono text-xs text-[#60A5FA] tabular-nums">
                  {formatINR(principal)}
                </span>
              </div>
              <input
                id="emi-principal"
                type="number"
                min={0}
                step={10000}
                value={principal}
                onChange={(e) => setPrincipal(Math.max(0, Number(e.target.value) || 0))}
                className="mt-2 h-11 w-full rounded-lg border border-white/[0.12] bg-[#050608] px-3 font-mono text-sm text-[#F4F6FA] tabular-nums focus:border-[#3B82F6] focus:outline-none"
              />
              <input
                type="range"
                aria-label="Adjust loan amount"
                min={25000}
                max={10000000}
                step={25000}
                value={Math.min(10000000, Math.max(25000, principal))}
                onChange={(e) => setPrincipal(Number(e.target.value))}
                className="mt-3 w-full accent-[#2563EB]"
              />
            </div>

            <div>
              <div className="flex items-center justify-between">
                <label htmlFor="emi-rate" className="text-xs font-medium text-[#D0D7E3]">
                  Annual Interest Rate (%)
                </label>
                <span className="font-mono text-xs text-[#60A5FA] tabular-nums">
                  {annualRatePct.toFixed(1)}%
                </span>
              </div>
              <input
                id="emi-rate"
                type="number"
                min={0}
                max={40}
                step={0.1}
                value={annualRatePct}
                onChange={(e) => setAnnualRatePct(Math.min(40, Math.max(0, Number(e.target.value) || 0)))}
                className="mt-2 h-11 w-full rounded-lg border border-white/[0.12] bg-[#050608] px-3 font-mono text-sm text-[#F4F6FA] tabular-nums focus:border-[#3B82F6] focus:outline-none"
              />
              <input
                type="range"
                aria-label="Adjust annual interest rate"
                min={0}
                max={24}
                step={0.1}
                value={Math.min(24, Math.max(0, annualRatePct))}
                onChange={(e) => setAnnualRatePct(Number(e.target.value))}
                className="mt-3 w-full accent-[#2563EB]"
              />
            </div>

            <div>
              <div className="flex items-center justify-between">
                <label htmlFor="emi-tenure" className="text-xs font-medium text-[#D0D7E3]">
                  Tenure (Years)
                </label>
                <span className="font-mono text-xs text-[#60A5FA] tabular-nums">
                  {tenureYears} {tenureYears === 1 ? "year" : "years"} ({Math.round(tenureYears * 12)} mo)
                </span>
              </div>
              <input
                id="emi-tenure"
                type="number"
                min={1}
                max={35}
                step={1}
                value={tenureYears}
                onChange={(e) => setTenureYears(Math.min(35, Math.max(1, Number(e.target.value) || 1)))}
                className="mt-2 h-11 w-full rounded-lg border border-white/[0.12] bg-[#050608] px-3 font-mono text-sm text-[#F4F6FA] tabular-nums focus:border-[#3B82F6] focus:outline-none"
              />
              <input
                type="range"
                aria-label="Adjust loan tenure in years"
                min={1}
                max={30}
                step={1}
                value={Math.min(30, Math.max(1, tenureYears))}
                onChange={(e) => setTenureYears(Number(e.target.value))}
                className="mt-3 w-full accent-[#2563EB]"
              />
            </div>
          </div>

          {/* Results */}
          <div className="space-y-6 border-t border-white/[0.08] pt-6 lg:col-span-7 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
            <div className="grid grid-cols-3 divide-x divide-white/[0.08] border-b border-white/[0.08] pb-5">
              <div className="pr-3">
                <p className="font-mono text-[10px] uppercase tracking-[0.08em] text-[#646E82]">
                  Monthly EMI
                </p>
                <p className="mt-1.5 font-display text-xl font-semibold text-[#F4F6FA] tabular-nums sm:text-3xl">
                  {formatINR(emiResult.monthlyEmi)}
                </p>
              </div>
              <div className="px-3">
                <p className="font-mono text-[10px] uppercase tracking-[0.08em] text-[#646E82]">
                  Total Interest
                </p>
                <p className="mt-1.5 font-display text-xl font-semibold text-[#60A5FA] tabular-nums sm:text-2xl">
                  {formatINR(emiResult.totalInterest)}
                </p>
              </div>
              <div className="pl-3">
                <p className="font-mono text-[10px] uppercase tracking-[0.08em] text-[#646E82]">
                  Total Payable
                </p>
                <p className="mt-1.5 font-display text-xl font-semibold text-[#D0D7E3] tabular-nums sm:text-2xl">
                  {formatINR(emiResult.totalPayable)}
                </p>
              </div>
            </div>

            {/* Clean Ratio Bar */}
            <div>
              <div className="flex justify-between font-mono text-[11px] text-[#9AA3B5] tabular-nums">
                <span>Principal {emiResult.principalPct}%</span>
                <span>Interest {emiResult.interestPct}%</span>
              </div>
              <div className="mt-2 flex h-2.5 overflow-hidden rounded-full bg-[#1C212E]">
                <div
                  className="bg-[#F4F6FA] transition-all duration-300"
                  style={{ width: `${emiResult.principalPct}%` }}
                />
                <div
                  className="bg-[#2563EB] transition-all duration-300"
                  style={{ width: `${emiResult.interestPct}%` }}
                />
              </div>
            </div>

            {/* Yearly Breakdown Table */}
            {emiResult.yearlySchedule.length > 0 && (
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.1em] text-[#646E82]">
                  Yearly Amortization Summary
                </p>
                <div className="mt-3 max-h-[260px] overflow-x-auto overflow-y-auto rounded-lg border border-white/[0.08]">
                  <table className="w-full min-w-[360px] text-left text-xs">
                    <thead className="sticky top-0 border-b border-white/[0.08] bg-[#050608] font-mono text-[10px] uppercase tracking-[0.08em] text-[#646E82]">
                      <tr>
                        <th className="px-3 py-2.5 font-normal">Year</th>
                        <th className="px-3 py-2.5 text-right font-normal">Principal</th>
                        <th className="px-3 py-2.5 text-right font-normal">Interest</th>
                        <th className="px-3 py-2.5 text-right font-normal">Balance</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-white/[0.05] font-mono tabular-nums">
                      {emiResult.yearlySchedule.map((row) => (
                        <tr key={row.year} className="hover:bg-white/[0.02]">
                          <td className="px-3 py-2 text-[#9AA3B5]">Yr {row.year}</td>
                          <td className="px-3 py-2 text-right text-[#F4F6FA]">
                            {formatINR(row.principalPaid)}
                          </td>
                          <td className="px-3 py-2 text-right text-[#60A5FA]">
                            {formatINR(row.interestPaid)}
                          </td>
                          <td className="px-3 py-2 text-right text-[#9AA3B5]">
                            {formatINR(row.endingBalance)}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-white/[0.08] pt-4">
              <p className="text-xs text-[#9AA3B5]">
                Need an interactive calculator or advisory portal like Meei Financial?
              </p>
              <button
                type="button"
                onClick={() =>
                  openInquiry(
                    "Client Website",
                    `I used your Loan EMI Planner (${formatINR(principal)} at ${annualRatePct}% for ${tenureYears}y) and would like a custom finance or advisory platform built.`
                  )
                }
                className="inline-flex min-h-[36px] items-center gap-1 whitespace-nowrap text-xs font-medium text-[#60A5FA] hover:text-[#93C5FD]"
              >
                Build a custom version
                <ArrowUpRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        </div>
      ) : (
        <div className="grid gap-8 border-t border-white/[0.08] pt-6 lg:grid-cols-12">
          {/* Participants Input */}
          <div className="space-y-4 lg:col-span-6">
            <div>
              <label
                htmlFor="split-title"
                className="block font-mono text-[11px] uppercase tracking-[0.1em] text-[#9AA3B5]"
              >
                Group / event name
              </label>
              <input
                id="split-title"
                type="text"
                value={splitTitle}
                onChange={(e) => setSplitTitle(e.target.value)}
                placeholder="Dinner, Hostel Rent, Trip..."
                className="mt-1.5 h-11 w-full rounded-lg border border-white/[0.12] bg-[#050608] px-3 text-sm text-[#F4F6FA] placeholder:text-[#646E82] focus:border-[#3B82F6] focus:outline-none"
              />
            </div>

            <div className="space-y-2.5">
              <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.08em] text-[#646E82]">
                <span>Person</span>
                <span className="pr-11">Amount paid (₹)</span>
              </div>

              {participants.map((p, idx) => (
                <div key={p.id} className="flex items-center gap-2">
                  <input
                    type="text"
                    value={p.name}
                    onChange={(e) => updateParticipant(p.id, "name", e.target.value)}
                    placeholder={`Person ${idx + 1}`}
                    aria-label={`Participant ${idx + 1} name`}
                    className="h-11 flex-1 rounded-lg border border-white/[0.12] bg-[#050608] px-3 text-sm text-[#F4F6FA] placeholder:text-[#646E82] focus:border-[#3B82F6] focus:outline-none"
                  />
                  <input
                    type="number"
                    min={0}
                    step={50}
                    value={p.paid}
                    onChange={(e) => updateParticipant(p.id, "paid", e.target.value)}
                    aria-label={`Amount paid by ${p.name || `person ${idx + 1}`}`}
                    className="h-11 w-28 rounded-lg border border-white/[0.12] bg-[#050608] px-3 text-right font-mono text-sm text-[#F4F6FA] tabular-nums focus:border-[#3B82F6] focus:outline-none sm:w-32"
                  />
                  <button
                    type="button"
                    onClick={() => removeParticipant(p.id)}
                    disabled={participants.length <= 2}
                    aria-label={`Remove ${p.name || `person ${idx + 1}`}`}
                    className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-white/[0.1] bg-[#050608] text-[#9AA3B5] transition-colors hover:border-[#F87171]/60 hover:text-[#F87171] disabled:opacity-40"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              ))}
            </div>

            <button
              type="button"
              onClick={addParticipant}
              className="btn-secondary min-h-[44px] w-full justify-center text-xs sm:w-auto"
            >
              <Plus className="h-4 w-4" />
              Add person
            </button>
          </div>

          {/* Settlements */}
          <div className="space-y-6 border-t border-white/[0.08] pt-6 lg:col-span-6 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
            <div className="grid grid-cols-2 divide-x divide-white/[0.08] border-b border-white/[0.08] pb-5">
              <div className="pr-4">
                <p className="font-mono text-[10px] uppercase tracking-[0.08em] text-[#646E82]">
                  Total spent
                </p>
                <p className="mt-1.5 font-display text-3xl font-semibold text-[#F4F6FA] tabular-nums">
                  {formatINR(splitResult.total)}
                </p>
              </div>
              <div className="pl-4">
                <p className="font-mono text-[10px] uppercase tracking-[0.08em] text-[#646E82]">
                  Equal share
                </p>
                <p className="mt-1.5 font-display text-3xl font-semibold text-[#60A5FA] tabular-nums">
                  {formatINR(splitResult.perPerson)}
                </p>
              </div>
            </div>

            <div>
              <h4 className="font-mono text-xs uppercase tracking-[0.1em] text-[#60A5FA]">
                Who pays whom
              </h4>
              {splitResult.transfers.length === 0 ? (
                <p className="mt-3 text-sm text-[#9AA3B5]">
                  Everyone is already settled up evenly.
                </p>
              ) : (
                <ul className="mt-3 divide-y divide-white/[0.06] border-t border-white/[0.08]">
                  {splitResult.transfers.map((t) => (
                    <li
                      key={`${t.from}-${t.to}`}
                      className="flex items-center justify-between gap-4 py-3 text-sm"
                    >
                      <span className="text-[#D0D7E3]">
                        <strong className="font-medium text-[#F4F6FA]">{t.from}</strong> pays{" "}
                        <strong className="font-medium text-[#F4F6FA]">{t.to}</strong>
                      </span>
                      <span className="font-mono font-medium text-[#60A5FA] tabular-nums">
                        {formatINR(t.amount)}
                      </span>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.08] pt-4">
              <button
                type="button"
                onClick={handleCopySplit}
                disabled={splitResult.balances.length === 0}
                className="btn-primary min-h-[44px] whitespace-nowrap text-xs disabled:opacity-50"
              >
                {copiedSplit ? (
                  <>
                    <Check className="h-4 w-4" />
                    Copied for WhatsApp
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4" />
                    Copy WhatsApp summary
                  </>
                )}
              </button>
              <button
                type="button"
                onClick={() =>
                  openInquiry(
                    "Client Website",
                    "I tried your Bill Splitter in the AI Lab and want a custom expense tracker or booking/payment tool built for my business."
                  )
                }
                className="inline-flex min-h-[36px] items-center gap-1 whitespace-nowrap text-xs font-medium text-[#60A5FA] hover:text-[#93C5FD]"
              >
                Build a custom version
                <ArrowUpRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default FinanceSplitTool;
