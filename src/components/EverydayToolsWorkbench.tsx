import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { Calculator, FileText, MessageSquareText, ShieldCheck } from "lucide-react";
import { SummarizerTool } from "./everyday/SummarizerTool";
import { MessagePolisherTool } from "./everyday/MessagePolisherTool";
import { FinanceSplitTool } from "./everyday/FinanceSplitTool";

export type EverydayToolId = "summarizer" | "polisher" | "finance";

const STORAGE_MODE_KEY = "ak_everyday_tool_mode_v1";

const TOOLS: { id: EverydayToolId; label: string; icon: typeof FileText }[] = [
  { id: "summarizer", label: "Smart Summarizer", icon: FileText },
  { id: "polisher", label: "Message Polisher", icon: MessageSquareText },
  { id: "finance", label: "EMI & Bill Split", icon: Calculator },
];

export function EverydayToolsWorkbench() {
  const [searchParams, setSearchParams] = useSearchParams();
  const rawTool = searchParams.get("tool");

  const [activeTool, setActiveTool] = useState<EverydayToolId>(() => {
    if (rawTool === "polisher" || rawTool === "finance" || rawTool === "summarizer") {
      return rawTool;
    }
    try {
      const saved = localStorage.getItem(STORAGE_MODE_KEY);
      if (saved === "polisher" || saved === "finance" || saved === "summarizer") {
        return saved;
      }
    } catch {
      // Ignore storage errors
    }
    return "summarizer";
  });

  useEffect(() => {
    if (rawTool === "polisher" || rawTool === "finance" || rawTool === "summarizer") {
      setActiveTool(rawTool);
    }
  }, [rawTool]);

  const handleSelectTool = (next: EverydayToolId) => {
    setActiveTool(next);
    try {
      localStorage.setItem(STORAGE_MODE_KEY, next);
    } catch {
      // Ignore storage errors
    }
    const nextParams = new URLSearchParams(searchParams);
    nextParams.set("tab", "everyday");
    nextParams.set("tool", next);
    setSearchParams(nextParams, { replace: true });
  };

  return (
    <div className="space-y-6">
      {/* Compact Mode Switcher + Honest Privacy Notice */}
      <div className="flex flex-col justify-between gap-4 border-b border-white/[0.08] pb-5 lg:flex-row lg:items-center">
        <div
          role="tablist"
          aria-label="Everyday free browser tools"
          className="-mx-1 flex flex-nowrap gap-2 overflow-x-auto px-1 [scrollbar-width:none] sm:flex-wrap sm:overflow-visible [&::-webkit-scrollbar]:hidden"
        >
          {TOOLS.map((tool) => {
            const Icon = tool.icon;
            const selected = activeTool === tool.id;
            return (
              <button
                key={tool.id}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => handleSelectTool(tool.id)}
                className={`inline-flex min-h-[44px] shrink-0 items-center gap-2 whitespace-nowrap rounded-lg border px-4 text-sm font-medium transition-colors ${
                  selected
                    ? "border-[#3B82F6] bg-[#2563EB]/20 text-[#F4F6FA]"
                    : "border-white/[0.1] bg-[#050608] text-[#9AA3B5] hover:border-white/25 hover:text-[#F4F6FA]"
                }`}
              >
                <Icon className={`h-4 w-4 ${selected ? "text-[#60A5FA]" : "text-[#646E82]"}`} />
                {tool.label}
              </button>
            );
          })}
        </div>

        <p className="inline-flex items-center gap-2 font-mono text-[11px] text-[#9AA3B5]">
          <ShieldCheck className="h-4 w-4 shrink-0 text-[#60A5FA]" />
          <span>100% private in-browser · Free forever</span>
        </p>
      </div>

      {/* Active Everyday Tool */}
      <div>
        {activeTool === "summarizer" && <SummarizerTool />}
        {activeTool === "polisher" && <MessagePolisherTool />}
        {activeTool === "finance" && <FinanceSplitTool />}
      </div>
    </div>
  );
}

export default EverydayToolsWorkbench;
