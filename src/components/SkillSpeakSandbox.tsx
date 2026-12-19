import { useState } from "react";
import { CheckCircle2, MessageSquare, Search } from "lucide-react";
import { scoreJobDescription, type JDMatchResult } from "@/lib/jdMatcher";

interface TamilPhrase {
  tamil: string;
  english: string;
}

const TAMIL_PHRASES: TamilPhrase[] = [
  {
    tamil: "Ennaku programming romba pudikkum, project-la work panna eppovum ready.",
    english:
      "I have a strong passion for software engineering and am ready to collaborate with cross-functional teams to ship reliable production systems.",
  },
  {
    tamil: "College-la theory dhaan solli thandhanga, aana naana neriya projects panni kathukitten.",
    english:
      "While my academic program emphasized foundational theory, I bridged the gap independently by architecting and deploying end-to-end AI applications.",
  },
  {
    tamil: "En team mates kooda adjust panni velai seiya theriyum, entha problem vandhalum solve pannuvom.",
    english:
      "I work effectively inside collaborative teams, using structured communication to resolve technical blockers and meet delivery milestones.",
  },
  {
    tamil: "Ennaku technology pudhusa irundhalum seekram padichiduven.",
    english:
      "I learn unfamiliar stacks quickly and translate new documentation into working prototypes under tight delivery timelines.",
  },
];

const JD_TEMPLATES = {
  gen_ai:
    "We are seeking an AI Engineer with hands-on experience in Python, building multi-agent architectures using LangGraph, storing vector embeddings in Pinecone, and configuring advanced RAG models. Experience deploying to AWS is a plus.",
  full_stack:
    "Looking for a Full-Stack Engineer proficient in React, TypeScript, Python, and building asynchronous REST APIs via FastAPI. Familiarity with Supabase or PostgreSQL is required.",
};

export function SkillSpeakSandbox() {
  const [activeTab, setActiveTab] = useState<"translator" | "scanner">("translator");
  const [selectedTamilIdx, setSelectedTamilIdx] = useState<number | null>(null);
  const [customTamil, setCustomTamil] = useState("");
  const [translatedText, setTranslatedText] = useState("");
  const [isTranslating, setIsTranslating] = useState(false);

  const [jdInput, setJdInput] = useState("");
  const [scanResult, setScanResult] = useState<JDMatchResult | null>(null);

  const handleTranslate = (idx: number | null) => {
    let resultText = "";
    if (idx !== null) {
      resultText = TAMIL_PHRASES[idx].english;
      setSelectedTamilIdx(idx);
    } else {
      if (!customTamil.trim()) return;
      resultText =
        "I bring practical experience building production AI workflows, integrating typed backend APIs, and shipping responsive web interfaces focused on measurable user outcomes.";
      setSelectedTamilIdx(null);
    }

    setIsTranslating(true);
    setTranslatedText("");
    window.setTimeout(() => {
      setIsTranslating(false);
      setTranslatedText(resultText);
    }, 320);
  };

  const handleScan = () => {
    if (!jdInput.trim()) return;
    setScanResult(scoreJobDescription(jdInput));
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 border-b border-white/[0.08] pb-5 sm:flex-row sm:items-center">
        <div>
          <h3 className="font-display text-xl font-semibold text-[#F4F6FA]">
            SkillSpeak NLP &amp; JD Alignment Console
          </h3>
          <p className="mt-1 text-sm text-[#9AA3B5]">
            Convert colloquial Tamil statements into interview-ready English or score any job
            description against my production stack.
          </p>
        </div>

        <div
          role="tablist"
          aria-label="SkillSpeak mode"
          className="inline-flex rounded-lg border border-white/[0.08] bg-[#050608] p-1"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === "translator"}
            onClick={() => setActiveTab("translator")}
            className={`min-h-[38px] whitespace-nowrap rounded-md px-3.5 text-xs font-medium transition-colors ${
              activeTab === "translator"
                ? "bg-[#2563EB] text-[#F4F6FA]"
                : "text-[#9AA3B5] hover:text-[#F4F6FA]"
            }`}
          >
            Tamil to English
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === "scanner"}
            onClick={() => setActiveTab("scanner")}
            className={`min-h-[38px] whitespace-nowrap rounded-md px-3.5 text-xs font-medium transition-colors ${
              activeTab === "scanner"
                ? "bg-[#2563EB] text-[#F4F6FA]"
                : "text-[#9AA3B5] hover:text-[#F4F6FA]"
            }`}
          >
            JD Alignment Scanner
          </button>
        </div>
      </div>

      {activeTab === "translator" ? (
        <div className="grid gap-6 md:grid-cols-2">
          <div className="space-y-3">
            <p className="font-mono text-xs uppercase tracking-[0.08em] text-[#646E82]">
              Select a sample phrase
            </p>
            <div className="space-y-2">
              {TAMIL_PHRASES.map((phrase, idx) => (
                <button
                  key={phrase.tamil}
                  type="button"
                  onClick={() => handleTranslate(idx)}
                  className={`w-full rounded-xl border p-3.5 text-left text-sm leading-relaxed transition-colors ${
                    selectedTamilIdx === idx
                      ? "border-[#3B82F6] bg-[#2563EB]/10 text-[#F4F6FA]"
                      : "border-white/[0.08] bg-[#050608] text-[#9AA3B5] hover:border-white/20 hover:text-[#F4F6FA]"
                  }`}
                >
                  &ldquo;{phrase.tamil}&rdquo;
                </button>
              ))}
            </div>

            <div className="flex flex-col gap-2 pt-2 sm:flex-row">
              <label htmlFor="skillspeak-custom-tamil" className="sr-only">
                Custom Tamil or Tanglish phrase
              </label>
              <input
                id="skillspeak-custom-tamil"
                type="text"
                value={customTamil}
                onChange={(e) => setCustomTamil(e.target.value)}
                placeholder="Or enter a custom Tanglish sentence..."
                className="min-h-[44px] flex-1 rounded-lg border border-white/10 bg-[#050608] px-3.5 text-sm text-[#F4F6FA] placeholder:text-[#646E82] focus:border-[#3B82F6] focus:outline-none"
              />
              <button
                type="button"
                onClick={() => handleTranslate(null)}
                disabled={!customTamil.trim()}
                className="btn-primary text-sm disabled:cursor-not-allowed disabled:opacity-50"
              >
                Refine
              </button>
            </div>
          </div>

          <div className="flex min-h-[240px] flex-col justify-between rounded-xl border border-white/[0.08] bg-[#050608] p-6">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.08em] text-[#60A5FA]">
                Executive Interview Output
              </p>

              {isTranslating ? (
                <p className="mt-6 font-mono text-xs text-[#9AA3B5]">Refining phrasing...</p>
              ) : translatedText ? (
                <div className="mt-5 space-y-4">
                  <p className="text-base leading-relaxed text-[#F4F6FA]">
                    &ldquo;{translatedText}&rdquo;
                  </p>
                  <div className="flex items-start gap-2 border-t border-white/[0.08] pt-4 text-xs text-[#9AA3B5]">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#3B82F6]" />
                    <span>
                      Framed for clarity, technical ownership, and collaborative delivery.
                    </span>
                  </div>
                </div>
              ) : (
                <div className="mt-10 flex flex-col items-center text-center text-[#646E82]">
                  <MessageSquare className="mb-3 h-7 w-7" />
                  <p className="max-w-[240px] text-sm">
                    Choose a phrase on the left or type your own sentence to view the refined
                    output.
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      ) : (
        <div className="grid gap-6 md:grid-cols-2">
          <div className="space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <label
                htmlFor="skillspeak-jd-input"
                className="font-mono text-xs uppercase tracking-[0.08em] text-[#646E82]"
              >
                Job Description
              </label>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setJdInput(JD_TEMPLATES.gen_ai);
                    setScanResult(null);
                  }}
                  className="rounded-md border border-white/10 bg-[#050608] px-2.5 py-1 text-xs text-[#9AA3B5] transition-colors hover:border-white/25 hover:text-[#F4F6FA]"
                >
                  AI Engineer
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setJdInput(JD_TEMPLATES.full_stack);
                    setScanResult(null);
                  }}
                  className="rounded-md border border-white/10 bg-[#050608] px-2.5 py-1 text-xs text-[#9AA3B5] transition-colors hover:border-white/25 hover:text-[#F4F6FA]"
                >
                  Full-Stack
                </button>
              </div>
            </div>

            <textarea
              id="skillspeak-jd-input"
              value={jdInput}
              onChange={(e) => setJdInput(e.target.value)}
              rows={7}
              placeholder="Paste requirements from a job description..."
              className="w-full resize-none rounded-xl border border-white/10 bg-[#050608] p-3.5 text-sm leading-relaxed text-[#F4F6FA] placeholder:text-[#646E82] focus:border-[#3B82F6] focus:outline-none"
            />

            <button
              type="button"
              onClick={handleScan}
              disabled={!jdInput.trim()}
              className="btn-primary w-full disabled:cursor-not-allowed disabled:opacity-50"
            >
              <Search className="h-4 w-4" />
              Score Stack Alignment
            </button>
          </div>

          <div className="flex min-h-[240px] flex-col rounded-xl border border-white/[0.08] bg-[#050608] p-6">
            <p className="font-mono text-xs uppercase tracking-[0.08em] text-[#60A5FA]">
              Alignment Report
            </p>

            {scanResult ? (
              <div className="mt-5 space-y-5">
                <div className="flex items-baseline justify-between">
                  <span className="text-sm text-[#9AA3B5]">Match Score</span>
                  <span className="font-display text-3xl font-semibold text-[#F4F6FA] tabular-nums">
                    {scanResult.score}%
                  </span>
                </div>

                <div className="h-2 w-full overflow-hidden rounded-full bg-[#121620]">
                  <div
                    className="h-full rounded-full bg-[#2563EB] transition-all duration-500"
                    style={{ width: `${scanResult.score}%` }}
                  />
                </div>

                {scanResult.matchedSkills.length > 0 && (
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#646E82]">
                      Matched Skills
                    </p>
                    <p className="mt-1.5 text-sm text-[#F4F6FA]">
                      {scanResult.matchedSkills.join(" · ")}
                    </p>
                  </div>
                )}

                {scanResult.missingSkills.length > 0 && (
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#646E82]">
                      Not Mentioned
                    </p>
                    <p className="mt-1.5 text-xs text-[#9AA3B5]">
                      {scanResult.missingSkills.join(" · ")}
                    </p>
                  </div>
                )}

                <p className="border-t border-white/[0.08] pt-4 text-sm leading-relaxed text-[#D0D7E3]">
                  {scanResult.recommendation}
                </p>
              </div>
            ) : (
              <div className="mt-10 flex flex-col items-center text-center text-[#646E82]">
                <Search className="mb-3 h-7 w-7" />
                <p className="max-w-[240px] text-sm">
                  Paste a role description or select a template to calculate stack overlap.
                </p>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

export default SkillSpeakSandbox;
