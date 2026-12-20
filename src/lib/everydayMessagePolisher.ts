export type MessagePurpose = "email" | "whatsapp" | "leave" | "followup" | "complaint";
export type MessageTone = "polite" | "direct" | "warm" | "formal";

export interface PolishMessageInput {
  roughNotes: string;
  purpose: MessagePurpose;
  tone: MessageTone;
  recipient?: string;
  sender?: string;
  keyDetail?: string;
}

export interface PolishedMessageResult {
  subject: string;
  body: string;
  wordCount: number;
  readingSeconds: number;
  improvements: string[];
}

export interface MessagePreset {
  id: string;
  label: string;
  purpose: MessagePurpose;
  tone: MessageTone;
  recipient: string;
  sender: string;
  keyDetail: string;
  roughNotes: string;
}

export const MESSAGE_PRESETS: MessagePreset[] = [
  {
    id: "leave",
    label: "Leave Request",
    purpose: "leave",
    tone: "polite",
    recipient: "Karthik",
    sender: "Adithya",
    keyDetail: "22–23 December 2026",
    roughNotes:
      "hi sir i need leave for 2 days bcuz of family function at home. i will finish urgent tasks before leaving and check whatsapp if anything urgent. pls approve thx",
  },
  {
    id: "quote",
    label: "Quote Follow-Up",
    purpose: "followup",
    tone: "warm",
    recipient: "Priya",
    sender: "Adithya",
    keyDetail: "Website Redesign Proposal (₹35,000)",
    roughNotes:
      "just checking if u saw the proposal i sent last week. let me know if u have questions or want to change scope so we can start next monday",
  },
  {
    id: "complaint",
    label: "Refund Follow-Up",
    purpose: "complaint",
    tone: "direct",
    recipient: "Support Team",
    sender: "Ravi",
    keyDetail: "Order #IND-88412 · ₹2,499",
    roughNotes:
      "i ordered product 10 days back still not delivered and no reply. pls either deliver it tomorrow or refund my money asap",
  },
  {
    id: "whatsapp",
    label: "WhatsApp Reply",
    purpose: "whatsapp",
    tone: "warm",
    recipient: "Suresh",
    sender: "Team",
    keyDetail: "Booking slot: Saturday 11:00 AM",
    roughNotes:
      "yes we are available saturday morning. u can confirm by replying yes here and bring reference photos if u have",
  },
];

const SHORTCUT_REPLACEMENTS: [RegExp, string][] = [
  [/\bpls\b|\bplz\b/gi, "please"],
  [/\bthx\b|\bthnx\b|\btq\b/gi, "thank you"],
  [/\bbcuz\b|\bbcz\b|\bcos\b/gi, "because"],
  [/\bu\b/g, "you"],
  [/\bur\b/gi, "your"],
  [/\bmsg\b/gi, "message"],
  [/\basap\b/gi, "at the earliest"],
  [/\bim\b/g, "I'm"],
  [/\bi\b/g, "I"],
  [/\bidk\b/gi, "I am not sure"],
  [/\bkindly do the needful\b/gi, "please help resolve this"],
  [/\b(um+|uh+|like basically|basically just|actually just)\b/gi, ""],
];

function cleanLine(input: string, improvements: Set<string>): string {
  let line = input.trim();
  const original = line;

  for (const [pattern, replacement] of SHORTCUT_REPLACEMENTS) {
    if (pattern.test(line)) {
      line = line.replace(pattern, replacement);
      if (replacement === "") {
        improvements.add("Removed filler phrasing");
      } else {
        improvements.add("Expanded casual shorthand into clear language");
      }
    }
  }

  line = line
    .replace(/\s{2,}/g, " ")
    .replace(/!{2,}/g, ".")
    .replace(/\?{2,}/g, "?")
    .replace(/^(hi|hello|hey)\s+(sir|madam|team|bro)\s+/i, "")
    .trim();

  if (!line) return "";

  if (line !== original && !/[.!?]$/.test(line)) {
    improvements.add("Normalized punctuation and sentence casing");
  }

  // Capitalize sentence starts
  line = line.charAt(0).toUpperCase() + line.slice(1);
  line = line.replace(/([.!?]\s+)([a-z])/g, (_, sep, ch) => `${sep}${ch.toUpperCase()}`);

  if (!/[.!?]$/.test(line)) {
    line += ".";
  }

  return line;
}

function getGreeting(tone: MessageTone, purpose: MessagePurpose, recipient: string): string {
  const name = recipient.trim() || (purpose === "complaint" ? "Support Team" : "there");
  if (purpose === "whatsapp") {
    return tone === "formal" ? `Hello ${name},` : `Hi ${name},`;
  }
  switch (tone) {
    case "formal":
      return `Dear ${name},`;
    case "warm":
      return `Hi ${name},`;
    case "direct":
      return `Hello ${name},`;
    default:
      return `Hi ${name},`;
  }
}

function getOpening(purpose: MessagePurpose, tone: MessageTone): string {
  if (purpose === "whatsapp") {
    return tone === "warm"
      ? "Thanks for reaching out."
      : tone === "formal"
        ? "Thank you for contacting us."
        : "Quick update regarding your request:";
  }
  if (purpose === "leave") {
    return tone === "formal"
      ? "I am writing to formally request leave from work."
      : tone === "direct"
        ? "I would like to request time off on the dates below."
        : "I hope you are doing well. I am writing to request leave.";
  }
  if (purpose === "followup") {
    return tone === "warm"
      ? "Hope your week is going well. I wanted to follow up briefly on our previous message."
      : tone === "direct"
        ? "Following up on my earlier note so we can confirm next steps."
        : "I hope this message finds you well. I am following up on the details shared earlier.";
  }
  if (purpose === "complaint") {
    return tone === "direct"
      ? "I am writing regarding an unresolved issue that needs prompt attention."
      : "I am reaching out to request assistance resolving an issue with my recent order or request.";
  }
  return tone === "warm"
    ? "Hope you are doing well."
    : tone === "formal"
      ? "I hope this message finds you well."
      : "";
}

function getClosing(purpose: MessagePurpose, tone: MessageTone): string {
  if (purpose === "leave") {
    return tone === "direct"
      ? "Please confirm approval when you get a moment."
      : "I would appreciate your approval and am happy to ensure a smooth handover before I leave.";
  }
  if (purpose === "followup") {
    return tone === "direct"
      ? "Please let me know how you would like to proceed."
      : "Please share your thoughts whenever convenient, and I will be glad to answer any questions.";
  }
  if (purpose === "complaint") {
    return "Please share an update with the expected resolution timeline at your earliest convenience.";
  }
  if (purpose === "whatsapp") {
    return tone === "warm"
      ? "Let me know if you need anything else!"
      : "Please reply here to confirm or ask any questions.";
  }
  return tone === "direct"
    ? "Please let me know your availability or feedback."
    : "Thank you for your time. I look forward to hearing from you.";
}

function getSignOff(tone: MessageTone, purpose: MessagePurpose, sender: string): string {
  const from = sender.trim() || "Best";
  if (purpose === "whatsapp") {
    return sender.trim() ? `— ${sender.trim()}` : "";
  }
  const valediction =
    tone === "formal"
      ? "Sincerely,"
      : tone === "warm"
        ? "Warm regards,"
        : tone === "direct"
          ? "Best,"
          : "Best regards,";
  return sender.trim() ? `${valediction}\n${from}` : valediction;
}

function buildSubject(purpose: MessagePurpose, keyDetail: string): string {
  const detail = keyDetail.trim();
  switch (purpose) {
    case "leave":
      return detail ? `Leave Request — ${detail}` : "Leave Request";
    case "followup":
      return detail ? `Following up: ${detail}` : "Quick follow-up on next steps";
    case "complaint":
      return detail ? `Assistance Required — ${detail}` : "Request for Order / Service Resolution";
    case "whatsapp":
      return detail ? `WhatsApp Message — ${detail}` : "WhatsApp Reply";
    default:
      return detail ? `Update regarding ${detail}` : "Quick note and next steps";
  }
}

export function polishEverydayMessage(input: PolishMessageInput): PolishedMessageResult {
  const raw = input.roughNotes.trim();
  const improvements = new Set<string>();

  if (!raw) {
    return {
      subject: buildSubject(input.purpose, input.keyDetail ?? ""),
      body: "",
      wordCount: 0,
      readingSeconds: 0,
      improvements: [],
    };
  }

  const lines = raw
    .split(/\n+/)
    .map((line) => cleanLine(line, improvements))
    .filter(Boolean);

  const greeting = getGreeting(input.tone, input.purpose, input.recipient ?? "");
  const opening = getOpening(input.purpose, input.tone);
  const closing = getClosing(input.purpose, input.tone);
  const signOff = getSignOff(input.tone, input.purpose, input.sender ?? "");

  const coreParagraph =
    lines.length > 2
      ? lines.map((line) => `• ${line}`).join("\n")
      : lines.join(" ");

  if (lines.length > 2) {
    improvements.add("Converted multiple points into a scannable bullet list");
  }

  const detailLine = input.keyDetail?.trim()
    ? `Reference: ${input.keyDetail.trim()}`
    : "";

  const parts = [
    greeting,
    opening,
    detailLine,
    coreParagraph,
    closing,
    signOff,
  ].filter(Boolean);

  improvements.add(`Structured with a ${input.tone} greeting, core message, and clear next step`);

  const body = parts.join("\n\n");
  const wordCount = (body.match(/\S+/g) ?? []).length;
  const readingSeconds = Math.max(4, Math.ceil((wordCount / 220) * 60));

  return {
    subject: buildSubject(input.purpose, input.keyDetail ?? ""),
    body,
    wordCount,
    readingSeconds,
    improvements: [...improvements],
  };
}
