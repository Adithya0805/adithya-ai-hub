import { Helmet } from "react-helmet-async";
import { Link, useSearchParams } from "react-router-dom";
import { ArrowUpRight, FileSearch, FlaskConical, MessageSquare, Terminal } from "lucide-react";
import { Layout } from "@/components/Layout";
import { MediGuardSandbox } from "@/components/MediGuardSandbox";
import { SkillSpeakSandbox } from "@/components/SkillSpeakSandbox";
import { SystemPromptStudio } from "@/components/SystemPromptStudio";

type LabTabId = "mediguard" | "skillspeak" | "prompts";

const LAB_TABS: { id: LabTabId; label: string; icon: typeof FlaskConical }[] = [
  { id: "mediguard", label: "MediGuard Sandbox", icon: FlaskConical },
  { id: "skillspeak", label: "SkillSpeak & JD Scanner", icon: MessageSquare },
  { id: "prompts", label: "Prompt Studio", icon: Terminal },
];

export default function Lab() {
  const [searchParams, setSearchParams] = useSearchParams();
  const rawTab = searchParams.get("tab");
  const activeTab: LabTabId =
    rawTab === "skillspeak" || rawTab === "prompts" ? rawTab : "mediguard";

  const setTab = (next: LabTabId) => {
    setSearchParams({ tab: next }, { replace: true });
  };

  return (
    <Layout>
      <Helmet>
        <title>AI Lab — Adithya Kuppusamy</title>
        <meta
          name="description"
          content="Interactive applied-AI workbench featuring the MediGuard multi-agent sandbox, SkillSpeak JD scanner, System Prompt Studio, and live ATS Resume Editor."
        />
      </Helmet>

      <section className="bg-[#050608] pb-20 pt-14 md:pb-28 md:pt-20">
        <div className="site-container">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#60A5FA]">
                Interactive AI Lab
              </p>
              <h1 className="mt-3 font-display text-4xl font-semibold tracking-[-0.03em] text-[#F4F6FA] sm:text-5xl">
                Hands-on architecture sandboxes
              </h1>
              <p className="mt-4 text-base leading-relaxed text-[#9AA3B5]">
                Explore working prototypes extracted from my portfolio projects — step through a
                5-agent clinical pipeline, test Tamil/JD NLP tools, compile structured prompts, or
                open the dedicated ATS Resume Editor.
              </p>
            </div>

            <Link
              to="/lab/resume-editor"
              className="group flex min-w-[260px] items-center justify-between gap-4 rounded-xl border border-[#3B82F6]/35 bg-[#0B0D12] p-4 transition-colors hover:border-[#3B82F6]"
            >
              <div className="flex items-start gap-3">
                <FileSearch className="mt-0.5 h-5 w-5 shrink-0 text-[#60A5FA]" />
                <div>
                  <p className="text-sm font-semibold text-[#F4F6FA]">ATS Resume Scanner</p>
                  <p className="text-xs text-[#9AA3B5]">Upload PDF/DOCX &amp; optimize live</p>
                </div>
              </div>
              <ArrowUpRight className="h-4 w-4 shrink-0 text-[#60A5FA] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </div>

          {/* Segmented Workbench Tabs */}
          <div
            role="tablist"
            aria-label="Interactive AI Lab tools"
            className="mt-10 flex flex-wrap gap-2 border-b border-white/[0.08] pb-5"
          >
            {LAB_TABS.map((tab) => {
              const Icon = tab.icon;
              const selected = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setTab(tab.id)}
                  className={`inline-flex min-h-[44px] items-center gap-2 whitespace-nowrap rounded-lg border px-4 text-sm font-medium transition-colors ${
                    selected
                      ? "border-[#2563EB] bg-[#2563EB] text-[#F4F6FA]"
                      : "border-white/10 bg-[#0B0D12] text-[#9AA3B5] hover:border-white/25 hover:text-[#F4F6FA]"
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  {tab.label}
                </button>
              );
            })}
          </div>

          {/* Active Workbench Panel */}
          <div className="mt-8 rounded-2xl border border-white/[0.08] bg-[#0B0D12] p-5 sm:p-8">
            {activeTab === "mediguard" && <MediGuardSandbox />}
            {activeTab === "skillspeak" && <SkillSpeakSandbox />}
            {activeTab === "prompts" && <SystemPromptStudio />}
          </div>
        </div>
      </section>
    </Layout>
  );
}
