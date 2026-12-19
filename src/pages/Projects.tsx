import { useMemo, useState } from "react";
import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Layout } from "@/components/Layout";
import { ProjectVisual } from "@/components/ProjectVisual";
import { SpotlightCard } from "@/components/SpotlightCard";
import { useStudioModals } from "@/components/StudioModalContext";
import { projects, type ProjectFilterGroup } from "@/data/projects";
import {
  countProjectsByGroup,
  filterProjectItems,
  PROJECT_FILTERS,
} from "@/lib/projectFilters";

const CAPABILITIES = [
  {
    num: "01",
    title: "Multi-Agent Systems",
    detail: "LangGraph orchestration, tool routing, RAG retrieval, and deterministic safety layers.",
  },
  {
    num: "02",
    title: "Client Web Platforms",
    detail: "Fast React/Next.js storefronts, booking workflows, and WhatsApp order automation.",
  },
  {
    num: "03",
    title: "Applied NLP & Voice",
    detail: "Bilingual Tamil/English processing, Whisper intake, and structured LLM extraction.",
  },
  {
    num: "04",
    title: "Automation & APIs",
    detail: "FastAPI, Node.js, Brevo/Resend pipelines, scheduled refresh jobs, and edge proxies.",
  },
];

function ProjectsContent() {
  const [selectedFilter, setSelectedFilter] = useState<ProjectFilterGroup>("All");
  const { openProject } = useStudioModals();

  const counts = useMemo(() => countProjectsByGroup(projects), []);
  const visibleProjects = useMemo(
    () => filterProjectItems(projects, selectedFilter),
    [selectedFilter]
  );

  return (
    <>
      <Helmet>
        <title>Work — Adithya Kuppusamy</title>
        <meta
          name="description"
          content="Selected AI products, multi-agent systems, live client web platforms, and automation engineering work by Adithya Kuppusamy."
        />
      </Helmet>

      <section className="border-b border-white/[0.08] bg-[#050608] pb-16 pt-12 md:pb-24 md:pt-20">
        <div className="site-container">
          <div className="max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#60A5FA]">
              Selected Work
            </p>
            <h1 className="mt-3 font-display text-4xl font-semibold tracking-[-0.03em] text-[#F4F6FA] sm:text-5xl">
              Products, platforms &amp; AI systems
            </h1>
            <p className="mt-4 text-base leading-relaxed text-[#9AA3B5]">
              Every build below links to a live site, active client preview, source repository, or
              interactive sandbox. Select any card to inspect architecture decisions and browse with
              arrow keys.
            </p>
          </div>

          {/* Mobile-scrollable Single-Line Filter Bar */}
          <div
            role="tablist"
            aria-label="Filter projects by discipline"
            className="-mx-4 mt-10 flex flex-nowrap gap-2 overflow-x-auto border-b border-white/[0.08] px-4 pb-6 [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0 [&::-webkit-scrollbar]:hidden"
          >
            {PROJECT_FILTERS.map((filter) => {
              const active = selectedFilter === filter;
              return (
                <button
                  key={filter}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedFilter(filter)}
                  className={`inline-flex min-h-[44px] shrink-0 items-center gap-2 whitespace-nowrap rounded-lg border px-4 text-sm font-medium transition-colors ${
                    active
                      ? "border-[#2563EB] bg-[#2563EB] text-[#F4F6FA]"
                      : "border-white/10 bg-[#0B0D12] text-[#9AA3B5] hover:border-white/25 hover:text-[#F4F6FA]"
                  }`}
                >
                  <span>{filter}</span>
                  <span
                    className={`font-mono text-xs tabular-nums ${
                      active ? "text-[#DBEAFE]" : "text-[#646E82]"
                    }`}
                  >
                    {counts[filter]}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Bento Project Grid */}
          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {visibleProjects.map((project) => {
              const isInProgress = project.status === "In Progress";
              return (
                <SpotlightCard
                  key={project.slug}
                  asButton
                  onClick={() => openProject(project, visibleProjects)}
                  className={`group flex flex-col ${
                    selectedFilter === "All" && project.slug === "mediaguard"
                      ? "md:col-span-2"
                      : ""
                  }`}
                >
                  <ProjectVisual
                    src={project.image}
                    alt={project.imageAlt || project.title}
                    title={project.title}
                    subtitle={project.category}
                    aspectClass={
                      project.slug === "mediaguard" && selectedFilter === "All"
                        ? "aspect-[16/9]"
                        : "aspect-[4/3]"
                    }
                  />
                  <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
                    <div>
                      <div className="flex flex-wrap items-center gap-x-2 font-mono text-[11px] uppercase tracking-[0.08em] text-[#9AA3B5]">
                        <span className={isInProgress ? "text-[#60A5FA]" : "text-[#D0D7E3]"}>
                          {project.status ?? "Completed"}
                        </span>
                        <span>·</span>
                        <span className="tabular-nums">{project.year}</span>
                        <span>·</span>
                        <span>{project.category}</span>
                      </div>
                      <h2 className="mt-2.5 font-display text-2xl font-semibold tracking-tight text-[#F4F6FA]">
                        {project.title}
                      </h2>
                      <p className="mt-2 text-sm leading-relaxed text-[#9AA3B5]">
                        {project.tagline}
                      </p>
                    </div>
                    <div className="mt-6 flex items-center justify-between gap-4 border-t border-white/[0.06] pt-4">
                      <span className="truncate font-mono text-xs text-[#646E82]">
                        {project.stack.slice(0, 3).join(" · ")}
                      </span>
                      <span className="inline-flex shrink-0 items-center gap-1 text-xs font-medium text-[#F4F6FA] group-hover:text-[#60A5FA]">
                        Case study
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </span>
                    </div>
                  </div>
                </SpotlightCard>
              );
            })}
          </div>
        </div>
      </section>

      {/* Capabilities Matrix */}
      <section className="bg-[#0B0D12]/60 py-16 md:py-24">
        <div className="site-container">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.12em] text-[#60A5FA]">
                Capabilities
              </p>
              <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-[#F4F6FA]">
                What I can architect for your team
              </h2>
            </div>
            <Link
              to="/services"
              className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-medium text-[#60A5FA] hover:text-[#93C5FD]"
            >
              View services
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-10 grid gap-8 border-t border-white/[0.08] pt-8 sm:grid-cols-2 lg:grid-cols-4">
            {CAPABILITIES.map((cap) => (
              <div key={cap.num}>
                <p className="font-mono text-xs text-[#3B82F6] tabular-nums">{cap.num}</p>
                <h3 className="mt-3 font-display text-lg font-semibold text-[#F4F6FA]">
                  {cap.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#9AA3B5]">{cap.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

export default function Projects() {
  return (
    <Layout>
      <ProjectsContent />
    </Layout>
  );
}
