export type SummaryDepth = "short" | "medium" | "detailed";

export interface ExtractedFacts {
  dates: string[];
  amounts: string[];
  emails: string[];
  phones: string[];
  urls: string[];
}

export interface StudyCard {
  id: string;
  term: string;
  prompt: string;
  answer: string;
}

export interface ActionItem {
  id: string;
  text: string;
}

export interface DocumentSummaryResult {
  bullets: string[];
  facts: ExtractedFacts;
  actions: ActionItem[];
  studyCards: StudyCard[];
  originalWords: number;
  summaryWords: number;
  reductionPct: number;
  readingSecondsSaved: number;
}

export interface SummarizerPreset {
  id: string;
  label: string;
  text: string;
}

export const SUMMARIZER_PRESETS: SummarizerPreset[] = [
  {
    id: "rental",
    label: "Rental Notice",
    text: `Dear Tenant,

This is a reminder that your annual rental agreement for Flat 204, Green Park Residency expires on 31 March 2027. If you wish to renew for another 11 months, please reply by 15 March 2027.

Monthly rent will be revised from ₹18,000 to ₹19,500 starting 1 April 2027. The refundable security deposit of ₹60,000 remains unchanged. Maintenance charges of ₹1,800 per month must be paid directly to the association before the 5th of every month.

Please ensure you submit updated address proof and signed renewal sheets to accounts@greenparkresidency.in or call +91 98400 11223 during office hours (10 AM to 6 PM). If you plan to vacate, kindly give 30 days prior notice and complete the final meter reading before handing over the keys.`,
  },
  {
    id: "study",
    label: "Study Notes",
    text: `Photosynthesis is the biological process by which green plants, algae, and certain bacteria convert light energy into chemical energy. The process occurs inside chloroplasts using the green pigment chlorophyll, which absorbs red and blue wavelengths while reflecting green light.

Photosynthesis consists of two primary stages: light-dependent reactions and the Calvin cycle. During light-dependent reactions in the thylakoid membranes, sunlight splits water molecules into oxygen, protons, and electrons, generating ATP and NADPH. During the Calvin cycle in the stroma, plants use ATP and NADPH to fix carbon dioxide from the atmosphere into glucose.

Students should remember that temperature, light intensity, and carbon dioxide concentration are the three main limiting factors affecting the rate of photosynthesis. Review the balanced equation 6CO2 + 6H2O -> C6H12O6 + 6O2 and practice drawing the labeled chloroplast diagram before Friday's biology test on 24 January 2027.`,
  },
  {
    id: "meeting",
    label: "Team Meeting",
    text: `Project Sync Notes — 12 December 2026

The mobile landing page redesign is complete and tested across Android and iOS devices. Hosting and domain renewal costs totaled ₹14,500 for the year.

Action items before launch:
- Karthik needs to finalize the WhatsApp booking message copy and share it by 18 December 2026.
- Priya must upload the final compressed gallery photos to the shared folder before noon on 19 December 2026.
- Send the payment confirmation link to billing@studioexample.com once the staging review is approved.
- Call the client coordinator at +91 88257 14576 to schedule the 15-minute launch walkthrough at https://example.com/launch-review.

Next check-in is scheduled for 20 December 2026 at 11:00 AM to verify analytics events and DNS propagation.`,
  },
];

const STOPWORDS = new Set([
  "the", "and", "for", "that", "this", "with", "from", "your", "have", "will", "into",
  "are", "was", "were", "has", "had", "been", "being", "about", "after", "before",
  "during", "while", "where", "which", "when", "what", "who", "whom", "their", "there",
  "they", "them", "these", "those", "than", "then", "also", "such", "only", "more",
  "most", "some", "any", "each", "both", "other", "over", "under", "very", "just",
  "into", "onto", "upon", "shall", "should", "would", "could", "must", "may", "might",
  "can", "need", "needs", "please", "kindly", "dear", "hello", "hi", "regards", "thanks",
  "thank", "note", "notes", "you", "our", "out", "not", "but", "per", "all", "its",
  "his", "her", "him", "she", "one", "two", "three", "four", "five", "new", "use",
]);

const ACTION_VERBS = /\b(please|kindly|must|need to|needs to|should|submit|pay|paid|reply|send|upload|call|schedule|complete|review|practice|finalize|share|ensure|bring|verify|check|contact|book|confirm|give)\b/i;

function countWords(text: string): number {
  const matches = text.trim().match(/\S+/g);
  return matches ? matches.length : 0;
}

function splitSentences(text: string): string[] {
  const normalized = text
    .replace(/\r\n/g, "\n")
    .replace(/[ \t]+/g, " ")
    .replace(/\n{2,}/g, "\n")
    .trim();

  if (!normalized) return [];

  const blocks = normalized
    .split(/\n+/)
    .map((line) => line.replace(/^[-*•\d.)]+\s+/, "").trim())
    .filter((line) => line.length > 0);

  const sentences: string[] = [];
  for (const block of blocks) {
    // Avoid splitting inside common decimals, initials, or domains
    const parts = block.split(/(?<=[.!?])\s+(?=[A-Z₹$€0-9])/).map((s) => s.trim());
    for (const part of parts) {
      if (part.length >= 18) {
        sentences.push(part);
      }
    }
  }
  return sentences;
}

function tokenizeContentWords(sentence: string): string[] {
  return sentence
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, " ")
    .split(/\s+/)
    .filter((w) => w.length >= 4 && !STOPWORDS.has(w) && !/^\d+$/.test(w));
}

function uniqueMatches(text: string, regex: RegExp, max = 8): string[] {
  const found = new Set<string>();
  const matches = text.match(regex) ?? [];
  for (const raw of matches) {
    const clean = raw.trim().replace(/[.,;:)]+$/, "");
    if (clean) found.add(clean);
    if (found.size >= max) break;
  }
  return [...found];
}

export function extractKeyFacts(text: string): ExtractedFacts {
  return {
    dates: uniqueMatches(
      text,
      /\b(?:\d{1,2}\s+(?:Jan(?:uary)?|Feb(?:ruary)?|Mar(?:ch)?|Apr(?:il)?|May|Jun(?:e)?|Jul(?:y)?|Aug(?:ust)?|Sep(?:tember)?|Oct(?:ober)?|Nov(?:ember)?|Dec(?:ember)?)\s+\d{2,4}|(?:Jan(?:uary)?|Feb(?:ruary)?|Mar(?:ch)?|Apr(?:il)?|May|Jun(?:e)?|Jul(?:y)?|Aug(?:ust)?|Sep(?:tember)?|Oct(?:ober)?|Nov(?:ember)?|Dec(?:ember)?)\s+\d{1,2}(?:,\s*\d{4})?|\d{1,2}[/-]\d{1,2}[/-]\d{2,4})\b/gi
    ),
    amounts: uniqueMatches(
      text,
      /(?:₹|Rs\.?\s*|\$|€)\s?\d[\d,]*(?:\.\d{1,2})?|\b\d[\d,]*(?:\.\d{1,2})?\s?(?:INR|USD|EUR)\b/gi
    ),
    emails: uniqueMatches(text, /\b[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}\b/gi),
    phones: uniqueMatches(
      text,
      /(?:\+?\d{1,3}[\s-]?)?(?:\d{5}[\s-]?\d{5}|\d{3}[\s-]\d{3}[\s-]\d{4})/g
    ),
    urls: uniqueMatches(text, /https?:\/\/[^\s<>"{}|\\^`[\]]+/gi),
  };
}

function escapeRegExp(str: string): string {
  return str.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

export function summarizeDocument(
  rawText: string,
  depth: SummaryDepth = "medium"
): DocumentSummaryResult {
  const text = rawText.trim();
  if (!text) {
    return {
      bullets: [],
      facts: { dates: [], amounts: [], emails: [], phones: [], urls: [] },
      actions: [],
      studyCards: [],
      originalWords: 0,
      summaryWords: 0,
      reductionPct: 0,
      readingSecondsSaved: 0,
    };
  }

  const originalWords = countWords(text);
  const sentences = splitSentences(text);

  if (sentences.length === 0) {
    return {
      bullets: [text],
      facts: extractKeyFacts(text),
      actions: [],
      studyCards: [],
      originalWords,
      summaryWords: originalWords,
      reductionPct: 0,
      readingSecondsSaved: 0,
    };
  }

  // Word frequency map
  const freq = new Map<string, number>();
  for (const s of sentences) {
    for (const w of tokenizeContentWords(s)) {
      freq.set(w, (freq.get(w) ?? 0) + 1);
    }
  }

  // Rank sentences by average content-word salience + gentle lead/numeric bonus
  const scored = sentences.map((sentence, index) => {
    const words = tokenizeContentWords(sentence);
    const uniqueWords = new Set(words);
    let score = 0;
    for (const w of uniqueWords) {
      score += freq.get(w) ?? 0;
    }
    const normalized = uniqueWords.size > 0 ? score / Math.sqrt(uniqueWords.size) : 0;
    const leadBoost = index === 0 ? 1.15 : 1;
    const factBoost = /[₹$€\d]|@|https?:/.test(sentence) ? 1.18 : 1;
    const lenPenalty = words.length < 4 ? 0.65 : words.length > 38 ? 0.88 : 1;

    return {
      index,
      sentence,
      score: normalized * leadBoost * factBoost * lenPenalty,
    };
  });

  const targetCount =
    depth === "short"
      ? Math.min(3, sentences.length)
      : depth === "medium"
        ? Math.min(5, sentences.length)
        : Math.min(8, sentences.length);

  const selected = [...scored]
    .sort((a, b) => b.score - a.score)
    .slice(0, targetCount)
    .sort((a, b) => a.index - b.index)
    .map((item) => item.sentence);

  const summaryWords = countWords(selected.join(" "));
  const reductionPct =
    originalWords > 0
      ? Math.max(0, Math.round(((originalWords - summaryWords) / originalWords) * 100))
      : 0;
  const readingSecondsSaved = Math.max(
    0,
    Math.round(((originalWords - summaryWords) / 220) * 60)
  );

  // Extract interactive action items
  const actions: ActionItem[] = [];
  const seenActions = new Set<string>();
  const rawLines = text
    .split(/\r?\n+/)
    .map((l) => l.replace(/^[-*•\d.)[\]\s]+/, "").trim())
    .filter((l) => l.length >= 16);

  const candidatePool = [...rawLines, ...sentences];
  for (const line of candidatePool) {
    if (!ACTION_VERBS.test(line)) continue;
    const trimmed = line.length > 160 ? `${line.slice(0, 157)}...` : line;
    const key = trimmed.toLowerCase();
    if (seenActions.has(key)) continue;
    seenActions.add(key);
    actions.push({ id: `act-${actions.length + 1}`, text: trimmed });
    if (actions.length >= 6) break;
  }

  // Generate Cloze-style study flashcards from highest-frequency domain terms
  const topTerms = [...freq.entries()]
    .filter(([word, count]) => word.length >= 5 && count >= 1)
    .sort((a, b) => b[1] - a[1] || b[0].length - a[0].length)
    .slice(0, 10)
    .map(([word]) => word);

  const studyCards: StudyCard[] = [];
  const usedSentences = new Set<number>();

  for (const term of topTerms) {
    if (studyCards.length >= 4) break;
    const match = scored.find(
      (s) =>
        !usedSentences.has(s.index) &&
        new RegExp(`\\b${escapeRegExp(term)}\\b`, "i").test(s.sentence) &&
        s.sentence.length >= 35
    );
    if (!match) continue;
    usedSentences.add(match.index);
    const termRegex = new RegExp(`\\b(${escapeRegExp(term)})\\b`, "i");
    const foundMatch = match.sentence.match(termRegex);
    const exactTerm = foundMatch?.[1] ?? term;
    const prompt = match.sentence.replace(termRegex, "________");

    studyCards.push({
      id: `card-${studyCards.length + 1}`,
      term: exactTerm,
      prompt,
      answer: match.sentence,
    });
  }

  return {
    bullets: selected,
    facts: extractKeyFacts(text),
    actions,
    studyCards,
    originalWords,
    summaryWords,
    reductionPct,
    readingSecondsSaved,
  };
}
