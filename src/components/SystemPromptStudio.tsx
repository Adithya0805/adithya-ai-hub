import { useMemo, useState } from "react";
import { Check, Copy, Play, Terminal } from "lucide-react";
import {
  compileSystemPrompt,
  estimateTokenCount,
  PROMPT_PRESETS,
  simulatePromptExecution,
  type DomainPresetId,
  type PromptFramework,
} from "@/lib/promptCompiler";

const FRAMEWORKS: { id: PromptFramework; label: string; note: string }[] = [
  { id: "anthropic", label: "Anthropic XML", note: "Structured reasoning tags" },
  { id: "openai", label: "JSON Schema", note: "Strict typed responses" },
  { id: "react", label: "ReAct Agent Loop", note: "Thought / Action cycle" },
  { id: "guardrails", label: "Guardrail Layer", note: "Injection & PII defense" },
];

export function SystemPromptStudio() {
  const [framework, setFramework] = useState<PromptFramework>("anthropic");
  const [presetId, setPresetId] = useState<DomainPresetId>("clinical");
  const [includeThinking, setIncludeThinking] = useState(true);
  const [includeDefense, setIncludeDefense] = useState(true);
  const [includeStrictOutput, setIncludeStrictOutput] = useState(true);
  const [testInput, setTestInput] = useState(PROMPT_PRESETS.clinical.testInput);
  const [copied, setCopied] = useState(false);
  const [output, setOutput] = useState<string | null>(null);

  const generatedPrompt = useMemo(
    () =>
      compileSystemPrompt({
        framework,
        presetId,
        includeThinking,
        includeDefense,
        includeStrictOutput,
      }),
    [framework, presetId, includeThinking, includeDefense, includeStrictOutput]
  );

  const estimatedTokens = useMemo(
    () => estimateTokenCount(generatedPrompt),
    [generatedPrompt]
  );

  const handlePresetChange = (nextId: DomainPresetId) => {
    setPresetId(nextId);
    setTestInput(PROMPT_PRESETS[nextId].testInput);
    setOutput(null);
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(generatedPrompt);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  const handleRunTest = () => {
    if (!testInput.trim()) return;
    setOutput(simulatePromptExecution(presetId));
  };

  const fileExt = framework === "anthropic" ? "xml" : framework === "openai" ? "json" : "txt";

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 border-b border-white/[0.08] pb-5 sm:flex-row sm:items-center">
        <div>
          <h3 className="font-display text-xl font-semibold text-[#F4F6FA]">
            System Prompt &amp; Guardrail Compiler
          </h3>
          <p className="mt-1 text-sm text-[#9AA3B5]">
            Assemble structured prompts across XML, JSON Schema, ReAct, and guardrail templates with
            live token estimation.
          </p>
        </div>

        <div className="flex items-center gap-4">
          <span className="font-mono text-xs text-[#9AA3B5] tabular-nums">
            ~{estimatedTokens} tokens
          </span>
          <button type="button" onClick={handleCopy} className="btn-secondary text-xs">
            {copied ? <Check className="h-4 w-4 text-[#60A5FA]" /> : <Copy className="h-4 w-4" />}
            {copied ? "Copied" : "Copy Prompt"}
          </button>
        </div>
      </div>

      {/* Domain & Framework Selection */}
      <div className="grid gap-6 lg:grid-cols-2">
        <div>
          <p className="mb-2.5 font-mono text-xs uppercase tracking-[0.08em] text-[#646E82]">
            1. Domain Preset
          </p>
          <div className="grid gap-2.5 sm:grid-cols-2">
            {(Object.keys(PROMPT_PRESETS) as DomainPresetId[]).map((id) => {
              const preset = PROMPT_PRESETS[id];
              const selected = presetId === id;
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => handlePresetChange(id)}
                  className={`rounded-xl border p-3.5 text-left transition-colors ${
                    selected
                      ? "border-[#3B82F6] bg-[#2563EB]/10"
                      : "border-white/[0.08] bg-[#050608] hover:border-white/20"
                  }`}
                >
                  <p className="text-sm font-medium text-[#F4F6FA]">{preset.title}</p>
                  <p className="mt-0.5 text-xs text-[#646E82]">{preset.domain}</p>
                </button>
              );
            })}
          </div>
        </div>

        <div>
          <p className="mb-2.5 font-mono text-xs uppercase tracking-[0.08em] text-[#646E82]">
            2. Output Framework
          </p>
          <div className="grid gap-2.5 sm:grid-cols-2">
            {FRAMEWORKS.map((fw) => {
              const selected = framework === fw.id;
              return (
                <button
                  key={fw.id}
                  type="button"
                  onClick={() => setFramework(fw.id)}
                  className={`rounded-xl border p-3.5 text-left transition-colors ${
                    selected
                      ? "border-[#3B82F6] bg-[#2563EB]/10"
                      : "border-white/[0.08] bg-[#050608] hover:border-white/20"
                  }`}
                >
                  <p className="text-sm font-medium text-[#F4F6FA]">{fw.label}</p>
                  <p className="mt-0.5 text-xs text-[#646E82]">{fw.note}</p>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Flags */}
      <div className="flex flex-wrap items-center gap-x-6 gap-y-3 rounded-xl border border-white/[0.08] bg-[#050608] px-4 py-3 text-sm text-[#D0D7E3]">
        <label className="inline-flex cursor-pointer items-center gap-2">
          <input
            type="checkbox"
            checked={includeThinking}
            onChange={(e) => setIncludeThinking(e.target.checked)}
            className="h-4 w-4 accent-[#2563EB]"
          />
          Reasoning scratchpad
        </label>
        <label className="inline-flex cursor-pointer items-center gap-2">
          <input
            type="checkbox"
            checked={includeDefense}
            onChange={(e) => setIncludeDefense(e.target.checked)}
            className="h-4 w-4 accent-[#2563EB]"
          />
          Anti-injection guardrails
        </label>
        <label className="inline-flex cursor-pointer items-center gap-2">
          <input
            type="checkbox"
            checked={includeStrictOutput}
            onChange={(e) => setIncludeStrictOutput(e.target.checked)}
            className="h-4 w-4 accent-[#2563EB]"
          />
          Strict output contract
        </label>
      </div>

      {/* Compiled Prompt View */}
      <div className="overflow-hidden rounded-xl border border-white/[0.08] bg-[#050608]">
        <div className="flex items-center justify-between border-b border-white/[0.08] px-4 py-2.5">
          <span className="inline-flex items-center gap-2 font-mono text-xs text-[#9AA3B5]">
            <Terminal className="h-3.5 w-3.5 text-[#3B82F6]" />
            system_prompt.{fileExt}
          </span>
          <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#646E82]">
            Compiled Output
          </span>
        </div>
        <pre className="max-h-[340px] overflow-auto p-4 font-mono text-xs leading-relaxed text-[#CBD5E1] whitespace-pre-wrap">
          {generatedPrompt}
        </pre>
      </div>

      {/* Test Runner */}
      <div className="rounded-xl border border-white/[0.08] bg-[#050608] p-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-sm font-medium text-[#F4F6FA]">Preview Simulated Response</p>
          <span className="font-mono text-[11px] text-[#646E82]">
            Deterministic sample output
          </span>
        </div>

        <div className="mt-3 flex flex-col gap-2 sm:flex-row">
          <label htmlFor="prompt-studio-test-input" className="sr-only">
            Sample test query
          </label>
          <input
            id="prompt-studio-test-input"
            type="text"
            value={testInput}
            onChange={(e) => setTestInput(e.target.value)}
            className="min-h-[44px] flex-1 rounded-lg border border-white/10 bg-[#0B0D12] px-3.5 text-sm text-[#F4F6FA] focus:border-[#3B82F6] focus:outline-none"
          />
          <button
            type="button"
            onClick={handleRunTest}
            disabled={!testInput.trim()}
            className="btn-primary text-sm disabled:cursor-not-allowed disabled:opacity-50"
          >
            <Play className="h-4 w-4" />
            Run Test
          </button>
        </div>

        {output && (
          <div className="mt-4 overflow-hidden rounded-lg border border-[#3B82F6]/30 bg-[#0B0D12] p-4">
            <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#60A5FA]">
              Evaluated Output
            </p>
            <pre className="mt-2 font-mono text-xs leading-relaxed text-[#E2E8F0] whitespace-pre-wrap">
              {output}
            </pre>
          </div>
        )}
      </div>
    </div>
  );
}

export default SystemPromptStudio;
