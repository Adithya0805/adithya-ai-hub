import { useEffect, useMemo, useRef, useState } from "react";
import {
  ArrowUpRight,
  Check,
  CheckSquare,
  Copy,
  Download,
  FileText,
  RotateCcw,
  Square,
  Upload,
} from "lucide-react";
import {
  SUMMARIZER_PRESETS,
  summarizeDocument,
  type SummaryDepth,
} from "@/lib/everydaySummarizer";
import { useStudioModals } from "@/components/StudioModalContext";

const STORAGE_KEY_TEXT = "ak_everyday_summarizer_text_v1";
const STORAGE_KEY_CHECKED = "ak_everyday_summarizer_checked_v1";

const DEPTH_OPTIONS: { id: SummaryDepth; label: string }[] = [
  { id: "short", label: "Short" },
  { id: "medium", label: "Balanced" },
  { id: "detailed", label: "Detailed" },
];

export function SummarizerTool() {
  const { openInquiry } = useStudioModals();
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const [sourceText, setSourceText] = useState<string>(() => {
    try {
      return localStorage.getItem(STORAGE_KEY_TEXT) ?? SUMMARIZER_PRESETS[0].text;
    } catch {
      return SUMMARIZER_PRESETS[0].text;
    }
  });
  const [fileName, setFileName] = useState<string | null>(null);
  const [depth, setDepth] = useState<SummaryDepth>("medium");
  const [isParsing, setIsParsing] = useState(false);
  const [uploadError, setUploadError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const [revealedIds, setRevealedIds] = useState<Record<string, boolean>>({});
  const [checkedActions, setCheckedActions] = useState<Record<string, boolean>>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY_CHECKED);
      return raw ? (JSON.parse(raw) as Record<string, boolean>) : {};
    } catch {
      return {};
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY_TEXT, sourceText);
    } catch {
      // Ignore storage quota issues
    }
  }, [sourceText]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY_CHECKED, JSON.stringify(checkedActions));
    } catch {
      // Ignore storage quota issues
    }
  }, [checkedActions]);

  const result = useMemo(() => summarizeDocument(sourceText, depth), [sourceText, depth]);

  const hasFacts =
    result.facts.dates.length > 0 ||
    result.facts.amounts.length > 0 ||
    result.facts.emails.length > 0 ||
    result.facts.phones.length > 0 ||
    result.facts.urls.length > 0;

  const completedActionCount = result.actions.filter((a) => checkedActions[a.text]).length;

  const applyPreset = (text: string) => {
    setSourceText(text);
    setFileName(null);
    setUploadError(null);
    setRevealedIds({});
  };

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadError(null);

    const ext = file.name.split(".").pop()?.toLowerCase() ?? "";
    if (!["txt", "md", "pdf", "docx", "doc"].includes(ext)) {
      setUploadError("Unsupported file type. Upload a .txt, .md, .pdf, or .docx file.");
      e.target.value = "";
      return;
    }

    setIsParsing(true);
    try {
      let extracted = "";
      if (ext === "txt" || ext === "md") {
        extracted = (await file.text()).trim();
      } else {
        const { extractTextFromFile } = await import("@/utils/resumeParser");
        const parsed = await extractTextFromFile(file);
        extracted = parsed.text;
      }

      if (!extracted) {
        setUploadError("No readable text was found in that file.");
      } else {
        setSourceText(extracted);
        setFileName(file.name);
        setRevealedIds({});
      }
    } catch (err) {
      setUploadError(
        err instanceof Error ? err.message : "Could not read that file. Try pasting the text."
      );
    } finally {
      setIsParsing(false);
      e.target.value = "";
    }
  };

  const buildPlainExport = () => {
    const lines = ["Summary", ...result.bullets.map((b) => `• ${b}`)];
    if (result.actions.length > 0) {
      lines.push("", "Action Checklist", ...result.actions.map((a) => `[${checkedActions[a.text] ? "x" : " "}] ${a.text}`));
    }
    if (result.facts.dates.length > 0) {
      lines.push("", `Dates: ${result.facts.dates.join(", ")}`);
    }
    if (result.facts.amounts.length > 0) {
      lines.push(`Amounts: ${result.facts.amounts.join(", ")}`);
    }
    return lines.join("\n");
  };

  const handleCopy = async () => {
    if (result.bullets.length === 0) return;
    try {
      await navigator.clipboard.writeText(buildPlainExport());
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  const handleDownload = () => {
    if (result.bullets.length === 0) return;
    const blob = new Blob([buildPlainExport()], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "smart-summary.txt";
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleHandOff = () => {
    openInquiry(
      "AI Product",
      "I tried the Smart Summarizer in your AI Lab and want a custom document summary or automated checklist workflow for my team."
    );
  };

  return (
    <div className="grid gap-8 lg:grid-cols-12">
      {/* Left Input Column */}
      <div className="space-y-5 lg:col-span-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h3 className="font-display text-xl font-semibold text-[#F4F6FA]">
              Document &amp; Notes Summarizer
            </h3>
            <p className="mt-1 text-sm text-[#9AA3B5]">
              Paste a notice, article, or study notes—or upload a file—to extract key points, dates,
              action items, and study cards locally.
            </p>
          </div>
        </div>

        {/* Sample Presets + Upload */}
        <div className="flex flex-wrap items-center gap-2">
          <span className="mr-1 font-mono text-[11px] uppercase tracking-[0.08em] text-[#646E82]">
            Try:
          </span>
          {SUMMARIZER_PRESETS.map((preset) => (
            <button
              key={preset.id}
              type="button"
              onClick={() => applyPreset(preset.text)}
              className="min-h-[38px] whitespace-nowrap rounded-lg border border-white/[0.1] bg-[#050608] px-3 text-xs font-medium text-[#D0D7E3] transition-colors hover:border-[#3B82F6] hover:text-[#F4F6FA]"
            >
              {preset.label}
            </button>
          ))}
        </div>

        <div>
          <div className="mb-2 flex items-center justify-between gap-3">
            <label
              htmlFor="summarizer-input"
              className="font-mono text-[11px] uppercase tracking-[0.1em] text-[#9AA3B5]"
            >
              Source text {fileName ? `· ${fileName}` : ""}
            </label>
            <div className="flex items-center gap-2">
              <input
                ref={fileInputRef}
                type="file"
                accept=".txt,.md,.pdf,.docx,.doc"
                onChange={handleFileUpload}
                className="sr-only"
                aria-label="Upload text, PDF, or Word document"
              />
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                disabled={isParsing}
                className="inline-flex min-h-[36px] items-center gap-1.5 whitespace-nowrap rounded-lg border border-white/[0.12] bg-[#050608] px-3 text-xs font-medium text-[#D0D7E3] transition-colors hover:border-[#3B82F6] hover:text-[#F4F6FA] disabled:opacity-60"
              >
                <Upload className="h-3.5 w-3.5 text-[#60A5FA]" />
                {isParsing ? "Reading file..." : "Upload PDF/DOCX/TXT"}
              </button>
              {sourceText && (
                <button
                  type="button"
                  onClick={() => {
                    setSourceText("");
                    setFileName(null);
                    setUploadError(null);
                  }}
                  aria-label="Clear source text"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/[0.1] bg-[#050608] text-[#9AA3B5] transition-colors hover:border-white/25 hover:text-[#F4F6FA]"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                </button>
              )}
            </div>
          </div>

          <textarea
            id="summarizer-input"
            rows={11}
            value={sourceText}
            onChange={(e) => {
              setSourceText(e.target.value);
              if (fileName) setFileName(null);
            }}
            placeholder="Paste a long email, WhatsApp message, rental notice, PDF text, or class notes here..."
            className="w-full resize-y rounded-xl border border-white/[0.12] bg-[#050608] p-4 text-sm leading-relaxed text-[#F4F6FA] placeholder:text-[#646E82] focus:border-[#3B82F6] focus:outline-none"
          />

          {uploadError && (
            <p className="mt-2 text-xs text-[#F87171]" role="alert">
              {uploadError}
            </p>
          )}
        </div>

        {/* Summary Depth Switcher */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.08] pt-4">
          <div className="flex items-center gap-2">
            <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#646E82]">
              Length
            </span>
            <div
              role="group"
              aria-label="Summary length"
              className="inline-flex rounded-lg border border-white/[0.08] bg-[#050608] p-0.5"
            >
              {DEPTH_OPTIONS.map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  aria-pressed={depth === opt.id}
                  onClick={() => setDepth(opt.id)}
                  className={`min-h-[36px] whitespace-nowrap rounded-md px-3 text-xs font-medium transition-colors ${
                    depth === opt.id
                      ? "bg-[#2563EB] text-[#F4F6FA]"
                      : "text-[#9AA3B5] hover:text-[#F4F6FA]"
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          <p className="font-mono text-xs text-[#9AA3B5] tabular-nums">
            {result.originalWords} → {result.summaryWords} words
            {result.reductionPct > 0 ? ` (−${result.reductionPct}%)` : ""}
          </p>
        </div>
      </div>

      {/* Right Output Column */}
      <div className="space-y-6 border-t border-white/[0.08] pt-6 lg:col-span-6 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
        {result.bullets.length === 0 ? (
          <div className="flex min-h-[300px] flex-col items-center justify-center rounded-xl border border-dashed border-white/[0.12] bg-[#050608]/50 p-8 text-center">
            <FileText className="h-8 w-8 text-[#646E82]" />
            <p className="mt-4 font-display text-lg font-medium text-[#F4F6FA]">
              Ready to summarize your text
            </p>
            <p className="mt-1.5 max-w-sm text-sm text-[#9AA3B5]">
              Paste any document or notes on the left, or load a sample to see key points, dates,
              checklists, and study flashcards instantly.
            </p>
            <button
              type="button"
              onClick={() => applyPreset(SUMMARIZER_PRESETS[0].text)}
              className="btn-secondary mt-5 min-h-[44px] text-xs"
            >
              Load Rental Notice sample
            </button>
          </div>
        ) : (
          <>
            {/* Key Bullet Summary */}
            <div>
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h4 className="font-mono text-xs uppercase tracking-[0.1em] text-[#60A5FA]">
                  Key Takeaways
                  {result.readingSecondsSaved >= 5
                    ? ` · Saves ~${result.readingSecondsSaved}s`
                    : ""}
                </h4>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={handleCopy}
                    className="inline-flex min-h-[36px] items-center gap-1.5 whitespace-nowrap rounded-lg border border-white/[0.1] bg-[#050608] px-3 text-xs font-medium text-[#D0D7E3] transition-colors hover:border-[#3B82F6] hover:text-[#F4F6FA]"
                  >
                    {copied ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-[#34D399]" />
                        Copied
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        Copy
                      </>
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={handleDownload}
                    className="inline-flex min-h-[36px] items-center gap-1.5 whitespace-nowrap rounded-lg border border-white/[0.1] bg-[#050608] px-3 text-xs font-medium text-[#D0D7E3] transition-colors hover:border-[#3B82F6] hover:text-[#F4F6FA]"
                  >
                    <Download className="h-3.5 w-3.5" />
                    .txt
                  </button>
                </div>
              </div>

              <ul className="mt-4 divide-y divide-white/[0.06] border-t border-white/[0.08]">
                {result.bullets.map((bullet, idx) => (
                  <li key={`${idx}-${bullet.slice(0, 16)}`} className="flex gap-3 py-3 text-sm leading-relaxed text-[#E2E8F0]">
                    <span className="pt-0.5 font-mono text-xs text-[#3B82F6] tabular-nums">
                      0{idx + 1}
                    </span>
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Extracted Key Facts */}
            {hasFacts && (
              <div className="border-t border-white/[0.08] pt-5">
                <h4 className="font-mono text-xs uppercase tracking-[0.1em] text-[#646E82]">
                  Extracted Details
                </h4>
                <dl className="mt-3 grid gap-3 sm:grid-cols-2">
                  {result.facts.dates.length > 0 && (
                    <div>
                      <dt className="text-[11px] text-[#646E82]">Dates</dt>
                      <dd className="mt-1 font-mono text-xs text-[#F4F6FA]">
                        {result.facts.dates.join(" · ")}
                      </dd>
                    </div>
                  )}
                  {result.facts.amounts.length > 0 && (
                    <div>
                      <dt className="text-[11px] text-[#646E82]">Amounts</dt>
                      <dd className="mt-1 font-mono text-xs text-[#F4F6FA] tabular-nums">
                        {result.facts.amounts.join(" · ")}
                      </dd>
                    </div>
                  )}
                  {result.facts.emails.length > 0 && (
                    <div>
                      <dt className="text-[11px] text-[#646E82]">Emails</dt>
                      <dd className="mt-1 truncate font-mono text-xs text-[#93C5FD]">
                        {result.facts.emails.join(" · ")}
                      </dd>
                    </div>
                  )}
                  {result.facts.phones.length > 0 && (
                    <div>
                      <dt className="text-[11px] text-[#646E82]">Phone</dt>
                      <dd className="mt-1 font-mono text-xs text-[#F4F6FA] tabular-nums">
                        {result.facts.phones.join(" · ")}
                      </dd>
                    </div>
                  )}
                  {result.facts.urls.length > 0 && (
                    <div className="sm:col-span-2">
                      <dt className="text-[11px] text-[#646E82]">Links</dt>
                      <dd className="mt-1 truncate font-mono text-xs text-[#93C5FD]">
                        {result.facts.urls.join(" · ")}
                      </dd>
                    </div>
                  )}
                </dl>
              </div>
            )}

            {/* Action Checklist */}
            {result.actions.length > 0 && (
              <div className="border-t border-white/[0.08] pt-5">
                <div className="flex items-center justify-between gap-2">
                  <h4 className="font-mono text-xs uppercase tracking-[0.1em] text-[#646E82]">
                    Action Checklist
                  </h4>
                  <span className="font-mono text-[11px] text-[#9AA3B5] tabular-nums">
                    {completedActionCount} / {result.actions.length} done
                  </span>
                </div>
                <ul className="mt-3 space-y-2">
                  {result.actions.map((action) => {
                    const checked = Boolean(checkedActions[action.text]);
                    return (
                      <li key={action.id}>
                        <button
                          type="button"
                          onClick={() =>
                            setCheckedActions((prev) => ({
                              ...prev,
                              [action.text]: !prev[action.text],
                            }))
                          }
                          className="flex min-h-[40px] w-full items-start gap-2.5 rounded-lg px-2 py-2 text-left text-sm transition-colors hover:bg-white/[0.04]"
                        >
                          {checked ? (
                            <CheckSquare className="mt-0.5 h-4 w-4 shrink-0 text-[#60A5FA]" />
                          ) : (
                            <Square className="mt-0.5 h-4 w-4 shrink-0 text-[#646E82]" />
                          )}
                          <span
                            className={
                              checked ? "text-[#646E82] line-through" : "text-[#D0D7E3]"
                            }
                          >
                            {action.text}
                          </span>
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </div>
            )}

            {/* Quick Study Flashcards */}
            {result.studyCards.length > 0 && (
              <div className="border-t border-white/[0.08] pt-5">
                <h4 className="font-mono text-xs uppercase tracking-[0.1em] text-[#646E82]">
                  Quick Recall Cards (Tap to reveal)
                </h4>
                <div className="mt-3 grid gap-2.5 sm:grid-cols-2">
                  {result.studyCards.map((card) => {
                    const revealed = Boolean(revealedIds[card.id]);
                    return (
                      <button
                        key={card.id}
                        type="button"
                        onClick={() =>
                          setRevealedIds((prev) => ({ ...prev, [card.id]: !prev[card.id] }))
                        }
                        className={`min-h-[84px] rounded-lg border p-3.5 text-left transition-colors ${
                          revealed
                            ? "border-[#3B82F6]/50 bg-[#2563EB]/10"
                            : "border-white/[0.08] bg-[#050608] hover:border-white/25"
                        }`}
                      >
                        <p className="font-mono text-[10px] uppercase tracking-[0.08em] text-[#60A5FA]">
                          {revealed ? `Answer: ${card.term}` : "Tap to reveal keyword"}
                        </p>
                        <p className="mt-1.5 text-xs leading-relaxed text-[#D0D7E3]">
                          {revealed ? card.answer : card.prompt}
                        </p>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Handoff CTA */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.08] pt-5">
              <p className="text-xs text-[#9AA3B5]">
                Want this connected to your team&apos;s documents or WhatsApp?
              </p>
              <button
                type="button"
                onClick={handleHandOff}
                className="inline-flex min-h-[40px] items-center gap-1 whitespace-nowrap text-xs font-medium text-[#60A5FA] transition-colors hover:text-[#93C5FD]"
              >
                Build a custom version
                <ArrowUpRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

export default SummarizerTool;
