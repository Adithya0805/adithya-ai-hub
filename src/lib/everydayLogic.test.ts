import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { extractKeyFacts, summarizeDocument } from "./everydaySummarizer.ts";
import { polishEverydayMessage } from "./everydayMessagePolisher.ts";
import {
  calculateBillSplit,
  calculateLoanEmi,
  formatSplitSummaryText,
} from "./everydayFinance.ts";

describe("everydaySummarizer", () => {
  it("handles empty input cleanly without errors", () => {
    const empty = summarizeDocument("   ", "short");
    assert.deepEqual(empty.bullets, []);
    assert.equal(empty.originalWords, 0);
    assert.equal(empty.summaryWords, 0);
    assert.equal(empty.reductionPct, 0);
  });

  it("extracts real dates, amounts, emails, phones, and URLs", () => {
    const facts = extractKeyFacts(
      "Pay ₹18,000 before 31 March 2027. Email accounts@demo.in or call +91 98400 11223 or visit https://example.com/pay."
    );
    assert.ok(facts.amounts.includes("₹18,000"));
    assert.ok(facts.dates.includes("31 March 2027"));
    assert.ok(facts.emails.includes("accounts@demo.in"));
    assert.ok(facts.phones.includes("+91 98400 11223"));
    assert.ok(facts.urls.includes("https://example.com/pay"));
  });

  it("ranks bullets by depth and extracts actions and study cards", () => {
    const text = [
      "Photosynthesis converts sunlight into chemical energy inside chloroplasts using chlorophyll.",
      "Light reactions split water molecules into oxygen and generate ATP and NADPH.",
      "The Calvin cycle uses ATP and NADPH to fix carbon dioxide into glucose inside the stroma.",
      "Students must review the balanced equation before Friday on 24 January 2027.",
      "Please submit the labeled chloroplast diagram to teacher@school.in by morning.",
    ].join(" ");

    const short = summarizeDocument(text, "short");
    const detailed = summarizeDocument(text, "detailed");
    assert.equal(short.bullets.length, 3);
    assert.equal(detailed.bullets.length, 5);
    assert.ok(short.actions.length >= 1);
    assert.ok(short.studyCards.length >= 1);
  });
});

describe("everydayMessagePolisher", () => {
  it("returns empty body when notes are blank", () => {
    const result = polishEverydayMessage({
      roughNotes: "   ",
      purpose: "email",
      tone: "polite",
    });
    assert.equal(result.body, "");
    assert.equal(result.wordCount, 0);
  });

  it("expands casual shorthand and structures leave letters cleanly", () => {
    const result = polishEverydayMessage({
      roughNotes: "pls approve leave bcuz of family event thx u",
      purpose: "leave",
      tone: "formal",
      recipient: "Karthik",
      sender: "Adithya",
      keyDetail: "22–23 Dec 2026",
    });
    assert.match(result.subject, /Leave Request/);
    assert.match(result.body, /Dear Karthik,/);
    assert.match(result.body, /please/i);
    assert.match(result.body, /because/i);
    assert.match(result.body, /thank you/i);
    assert.match(result.body, /Sincerely,\nAdithya/);
    assert.ok(result.improvements.length >= 2);
  });
});

describe("everydayFinance", () => {
  it("handles zero principal and 0% interest loans without NaN", () => {
    const zeroLoan = calculateLoanEmi({ principal: 0, annualRatePct: 10, tenureMonths: 12 });
    assert.equal(zeroLoan.monthlyEmi, 0);
    assert.equal(zeroLoan.yearlySchedule.length, 0);

    const zeroInterest = calculateLoanEmi({
      principal: 120000,
      annualRatePct: 0,
      tenureMonths: 12,
    });
    assert.equal(zeroInterest.monthlyEmi, 10000);
    assert.equal(zeroInterest.totalInterest, 0);
    assert.equal(zeroInterest.principalPct, 100);
  });

  it("calculates reducing-balance EMI and amortization accurately", () => {
    const result = calculateLoanEmi({
      principal: 500000,
      annualRatePct: 9.5,
      tenureMonths: 60,
    });
    assert.equal(result.monthlyEmi, 10501);
    assert.ok(result.totalInterest > 125000 && result.totalInterest < 135000);
    assert.equal(result.yearlySchedule.length, 5);
    assert.equal(result.yearlySchedule[4].endingBalance, 0);
  });

  it("computes minimal-transfer group bill splits and WhatsApp summary text", () => {
    const split = calculateBillSplit([
      { id: "1", name: "Arjun", paid: 2400 },
      { id: "2", name: "Divya", paid: 900 },
      { id: "3", name: "Karthik", paid: 300 },
    ]);
    assert.equal(split.total, 3600);
    assert.equal(split.perPerson, 1200);
    assert.deepEqual(split.transfers, [
      { from: "Karthik", to: "Arjun", amount: 900 },
      { from: "Divya", to: "Arjun", amount: 300 },
    ]);

    const summary = formatSplitSummaryText("Trip", split);
    assert.match(summary, /Karthik pays Arjun ₹900/);
    assert.match(summary, /Divya pays Arjun ₹300/);
  });
});
