import { useMemo, useRef, useState } from "react";
import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  FileSearch,
  FlaskConical,
  MessageSquare,
  Search,
  Sparkles,
  Terminal,
} from "lucide-react";
import { Layout } from "@/components/Layout";
import { ShaderHeroCanvas } from "@/components/ShaderHeroCanvas";
import { MarqueeRibbon } from "@/components/MarqueeRibbon";
import { ProjectVisual } from "@/components/ProjectVisual";
import { SpotlightCard } from "@/components/SpotlightCard";
import { useStudioModals } from "@/components/StudioModalContext";
import { projects, STUDIO_HERO_IMAGE } from "@/data/projects";
import { splitByStatus } from "@/lib/projectFilters";
import { TRANSITION_EASE } from "@/lib/motion";

const METRICS = [
  { value: "14+", label: "Shipped & active", note: "AI products & client platforms" },
  { value: "5", label: "Coordinated agents", note: "LangGraph clinical pipeline" },
  { value: "64", label: "Civic schemes", note: "199 deterministic rules" },
  { value: "<1.1s", label: "Median LCP", note: "Edge-cached production web" },
];

const LAB_CARDS = [
  {
    title: "MediGuard Multi-Agent Sandbox",
    meta: "5-agent simulation · FHIR R4",
    desc: "Step through a supervised clinical triage graph, dynamic vitals parser, and real debugging post-mortems.",
    to: "/lab?tab=mediguard",
    icon: FlaskConical,
  },
  {
    title: "ATS Resume Scanner & Editor",
    meta: "Live parsing · AI optimization",
    desc: "Upload a PDF or DOCX resume, score keyword alignment against job descriptions, and refine bullets in place.",
    to: "/lab/resume-editor",
    icon: FileSearch,
  },
  {
    title: "SkillSpeak JD Matcher",
    meta: "Tamil NLP · Stack scoring",
    desc: "Translate colloquial Tamil into interview-ready English or run instant job description alignment scans.",
    to: "/lab?tab=skillspeak",
    icon: MessageSquare,
  },
  {
    title: "System Prompt Studio",
    meta: "XML · JSON Schema · ReAct",
    desc: "Compile structured prompts with guardrails, reasoning blocks, token counts, and simulated execution outputs.",
    to: "/lab?tab=prompts",
    icon: Terminal,
  },
];

const PROCESS_STEPS = [
  {
    num: "01",
    title: "Frame",
    desc: "Separate genuine bottlenecks from hype. Lock down user workflows, failure modes, and measurable targets before code.",
  },
  {
    num: "02",
    title: "Architect",
    desc: "Design deterministic guardrails around probabilistic models — typed schemas, clean state graphs, and edge-safe APIs.",
  },
  {
    num: "03",
    title: "Ship",
    desc: "Build full-stack interfaces with high visual craft, fast asset delivery, and zero broken states across mobile and desktop.",
  },
  {
    num: "04",
    title: "Refine",
    desc: "Trace outputs, tighten latency, strip unnecessary complexity, and iterate on real feedback rather than demo illusions.",
  },
];

const LIVE_STAGE_ITEMS = [
  {
    title: "Meei Financial Solution Services",
    meta: "Client Work · Completed",
    summary: "Corporate finance, loan advisory, and franchise desk with Ctrl+K navigation and WhatsApp Bridge.",
    href: "https://www.meeifinsol.com/",
  },
  {
    title: "MediGuard V2",
    meta: "Multi-Agent CDSS · <8s trace",
    summary: "Supervisor graph routing intake, triage, RAG diagnosis, drug safety, and FHIR reporting.",
    to: "/lab?tab=mediguard",
  },
  {
    title: "Focus Feed Media",
    meta: "Client Work · In Progress",
    summary: "Cinema shoot, 4K commercial production, and editing studio showcase for Ambur, Tamil Nadu.",
    href: "https://focusfeed-site.vercel.app/",
  },
];

function HomeContent() {
  const [stageMode, setStageMode] = useState<"shader" | "systems">("shader");
  const { openCommand, openInquiry, openProject } = useStudioModals();
  const prefersReducedMotion = useReducedMotion();
  const heroRef = useRef<HTMLElement | null>(null);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  const stageY = useTransform(scrollYProgress, [0, 1], prefersReducedMotion ? [0, 0] : [0, 42]);
  const copyY = useTransform(scrollYProgress, [0, 1], prefersReducedMotion ? [0, 0] : [0, 18]);

  const recentClients = useMemo(() => projects.filter((p) => p.recentClient), []);
  const { completed: completedClients, inProgress: activeClients } = useMemo(
    () => splitByStatus(recentClients),
    [recentClients]
  );

  const showcaseFlagships = useMemo(
    () => projects.filter((p) => p.flagship && !p.recentClient),
    []
  );
  const heroPrimary = showcaseFlagships[0] ?? projects[0];
  const secondaryGrid = showcaseFlagships.slice(1, 5);

  return (
    <>
      <Helmet>
        <title>Adithya Kuppusamy — Creative Technologist &amp; AI Product Builder</title>
        <meta
          name="description"
          content="Obsidian Studio portfolio of Adithya Kuppusamy — designing and engineering multi-agent AI products, live client platforms, and interactive AI sandboxes."
        />
      </Helmet>

      {/* ── HERO SECTION ──────────────────────────────────────────── */}
      <section
        ref={heroRef}
        className="relative overflow-hidden border-b border-white/[0.08] bg-[#050608]"
      >
        <ShaderHeroCanvas intensity={stageMode === "shader" ? 1 : 0.45} />

        <div className="site-container relative z-10 pb-14 pt-12 md:pb-20 md:pt-20">
          <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-10">
            {/* Left Copy Column */}
            <motion.div
              style={{ y: copyY }}
              initial={{ opacity: 0.01, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: TRANSITION_EASE }}
              className="lg:col-span-6"
            >
              <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#60A5FA]">
                Creative Technologist · AI Product Builder
              </p>

              <h1 className="mt-5 font-display text-4xl font-semibold leading-[1.05] tracking-[-0.03em] text-[#F4F6FA] sm:text-5xl lg:text-[58px]">
                Building AI products that feel engineered, not templated.
              </h1>

              <p className="mt-5 max-w-[52ch] text-base leading-relaxed text-[#9AA3B5] sm:text-lg">
                I design and ship multi-agent workflows, resilient client platforms, and interactive
                developer tools from Tamil Nadu, India.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <Link to="/work" className="btn-primary min-h-[44px] whitespace-nowrap">
                  Explore selected work
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <button
                  type="button"
                  onClick={() => openInquiry("Client Website")}
                  className="btn-secondary min-h-[44px] whitespace-nowrap"
                >
                  Start a project
                </button>
              </div>

              <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2">
                <Link
                  to="/lab"
                  className="inline-flex min-h-[36px] items-center gap-1.5 font-mono text-xs text-[#9AA3B5] transition-colors hover:text-[#F4F6FA]"
                >
                  <FlaskConical className="h-3.5 w-3.5 text-[#3B82F6]" />
                  <span>Open AI Lab</span>
                </Link>
                <button
                  type="button"
                  onClick={openCommand}
                  className="inline-flex min-h-[36px] items-center gap-2 font-mono text-xs text-[#9AA3B5] transition-colors hover:text-[#60A5FA]"
                >
                  <Search className="h-3.5 w-3.5 text-[#60A5FA]" />
                  <span>Quick jump</span>
                  <span className="rounded border border-white/[0.14] bg-[#0B0D12] px-1.5 py-0.5 text-[10px] text-[#D0D7E3]">
                    ⌘K
                  </span>
                </button>
              </div>
            </motion.div>

            {/* Right Interactive Visual Stage with scroll parallax */}
            <motion.div
              style={{ y: stageY }}
              initial={{ opacity: 0.01, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.08, ease: TRANSITION_EASE }}
              className="lg:col-span-6"
            >
              <SpotlightCard className="bg-[#0B0D12]/85 backdrop-blur-md">
                <div className="flex items-center justify-between gap-2 border-b border-white/[0.08] px-4 py-3">
                  <span className="whitespace-nowrap font-mono text-[11px] uppercase tracking-[0.1em] text-[#9AA3B5]">
                    <span className="hidden sm:inline">Studio </span>Stage
                  </span>
                  <div
                    role="tablist"
                    aria-label="Hero stage mode"
                    className="inline-flex rounded-lg border border-white/[0.08] bg-[#050608] p-0.5"
                  >
                    <button
                      type="button"
                      role="tab"
                      aria-selected={stageMode === "shader"}
                      onClick={() => setStageMode("shader")}
                      className={`min-h-[36px] whitespace-nowrap rounded-md px-3 font-mono text-[11px] font-medium transition-colors ${
                        stageMode === "shader"
                          ? "bg-[#2563EB] text-[#F4F6FA]"
                          : "text-[#9AA3B5] hover:text-[#F4F6FA]"
                      }`}
                    >
                      Interactive Shader
                    </button>
                    <button
                      type="button"
                      role="tab"
                      aria-selected={stageMode === "systems"}
                      onClick={() => setStageMode("systems")}
                      className={`min-h-[36px] whitespace-nowrap rounded-md px-3 font-mono text-[11px] font-medium transition-colors ${
                        stageMode === "systems"
                          ? "bg-[#2563EB] text-[#F4F6FA]"
                          : "text-[#9AA3B5] hover:text-[#F4F6FA]"
                      }`}
                    >
                      Live Systems
                    </button>
                  </div>
                </div>

                {stageMode === "shader" ? (
                  <div className="relative aspect-[16/10] w-full overflow-hidden">
                    <img
                      src={STUDIO_HERO_IMAGE}
                      alt="Obsidian smoked-glass architectural sculpture refracting electric cobalt light"
                      loading="eager"
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-cover object-center transition-transform duration-700 ease-out hover:scale-[1.03]"
                    />
                    <div
                      className="pointer-events-none absolute inset-0"
                      style={{
                        background:
                          "linear-gradient(180deg, rgba(5,6,8,0.04) 45%, rgba(5,6,8,0.82) 100%)",
                      }}
                    />
                    <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between gap-4">
                      <div>
                        <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#60A5FA]">
                          Featured System
                        </p>
                        <p className="font-display text-lg font-semibold text-[#F4F6FA]">
                          MediGuard V2 · LangGraph CDSS
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => openProject(heroPrimary, showcaseFlagships)}
                        className="min-h-[44px] whitespace-nowrap rounded-lg border border-white/15 bg-[#050608]/85 px-4 text-xs font-medium text-[#F4F6FA] backdrop-blur-sm transition-colors hover:border-[#3B82F6] hover:text-[#60A5FA]"
                      >
                        Inspect
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="divide-y divide-white/[0.08] p-2">
                    {LIVE_STAGE_ITEMS.map((item) =>
                      item.href ? (
                        <a
                          key={item.title}
                          href={item.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="group flex min-h-[104px] flex-col justify-between rounded-xl p-4 transition-colors hover:bg-[#121620]"
                        >
                          <div className="flex items-start justify-between gap-4">
                            <div>
                              <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#60A5FA]">
                                {item.meta}
                              </p>
                              <h3 className="mt-1 font-display text-lg font-semibold text-[#F4F6FA]">
                                {item.title}
                              </h3>
                            </div>
                            <ArrowUpRight className="h-4 w-4 shrink-0 text-[#646E82] transition-colors group-hover:text-[#60A5FA]" />
                          </div>
                          <p className="mt-2 text-sm text-[#9AA3B5]">{item.summary}</p>
                        </a>
                      ) : (
                        <Link
                          key={item.title}
                          to={item.to ?? "/work"}
                          className="group flex min-h-[104px] flex-col justify-between rounded-xl p-4 transition-colors hover:bg-[#121620]"
                        >
                          <div className="flex items-start justify-between gap-4">
                            <div>
                              <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#60A5FA]">
                                {item.meta}
                              </p>
                              <h3 className="mt-1 font-display text-lg font-semibold text-[#F4F6FA]">
                                {item.title}
                              </h3>
                            </div>
                            <ArrowUpRight className="h-4 w-4 shrink-0 text-[#646E82] transition-colors group-hover:text-[#60A5FA]" />
                          </div>
                          <p className="mt-2 text-sm text-[#9AA3B5]">{item.summary}</p>
                        </Link>
                      )
                    )}
                  </div>
                )}
              </SpotlightCard>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── FULL-WIDTH METRICS STRIP ──────────────────────────────── */}
      <section className="border-b border-white/[0.08] bg-[#050608]">
        <div className="site-container grid grid-cols-2 divide-y divide-white/[0.08] md:grid-cols-4 md:divide-x md:divide-y-0">
          {METRICS.map((metric) => (
            <div key={metric.label} className="px-3 py-7 first:pl-0 md:px-6 md:py-8 md:first:pl-0">
              <p className="font-display text-3xl font-semibold tracking-tight text-[#F4F6FA] tabular-nums md:text-4xl">
                {metric.value}
              </p>
              <p className="mt-1 text-sm font-medium text-[#D0D7E3]">{metric.label}</p>
              <p className="mt-0.5 text-xs text-[#646E82]">{metric.note}</p>
            </div>
          ))}
        </div>
      </section>

      <MarqueeRibbon />

      {/* ── RECENT CLIENT WORK ────────────────────────────────────── */}
      <section className="section-spacing border-b border-white/[0.08] bg-[#0B0D12]/40">
        <div className="site-container">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.12em] text-[#60A5FA]">
                Recent Client Work
              </p>
              <h2 className="mt-2 font-display text-3xl font-semibold tracking-[-0.025em] text-[#F4F6FA] sm:text-4xl">
                Delivered sites &amp; active builds
              </h2>
            </div>
            <p className="font-mono text-xs text-[#9AA3B5] tabular-nums">
              {completedClients.length} Completed · {activeClients.length} In Progress
            </p>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {recentClients.map((client) => {
              const isInProgress = client.status === "In Progress";
              return (
                <SpotlightCard
                  key={client.slug}
                  className="group flex flex-col justify-between bg-[#050608]"
                >
                  <div>
                    <button
                      type="button"
                      onClick={() => openProject(client, recentClients)}
                      className="block w-full text-left"
                      aria-label={`Inspect ${client.title} case study`}
                    >
                      <ProjectVisual
                        src={client.image}
                        alt={client.imageAlt || client.title}
                        title={client.title}
                        subtitle={client.category}
                        aspectClass="aspect-[4/3]"
                      />
                    </button>

                    <div className="p-5 sm:p-6">
                      <div className="flex flex-wrap items-center gap-x-2 font-mono text-[11px] uppercase tracking-[0.08em] text-[#9AA3B5]">
                        <span className={isInProgress ? "text-[#60A5FA]" : "text-[#F4F6FA]"}>
                          {client.status ?? "Completed"}
                        </span>
                        <span>·</span>
                        <span>{client.category}</span>
                      </div>

                      <h3 className="mt-2.5 font-display text-xl font-semibold tracking-tight text-[#F4F6FA]">
                        {client.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-[#9AA3B5]">
                        {client.tagline}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between gap-3 border-t border-white/[0.08] px-5 py-3.5 sm:px-6">
                    <button
                      type="button"
                      onClick={() => openProject(client, recentClients)}
                      className="min-h-[44px] text-xs font-medium text-[#D0D7E3] transition-colors hover:text-[#F4F6FA]"
                    >
                      Inspect details
                    </button>
                    {client.demo && client.demo !== "#" && (
                      <a
                        href={client.demo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[44px] items-center gap-1 whitespace-nowrap text-xs font-medium text-[#60A5FA] transition-colors hover:text-[#93C5FD]"
                      >
                        {isInProgress ? "Open preview" : "Visit live site"}
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    )}
                  </div>
                </SpotlightCard>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── SELECTED WORK (ASYMMETRIC BENTO) ──────────────────────── */}
      <section className="section-spacing bg-[#050608]">
        <div className="site-container">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.12em] text-[#60A5FA]">
                Selected Work
              </p>
              <h2 className="mt-2 font-display text-3xl font-semibold tracking-[-0.025em] text-[#F4F6FA] sm:text-4xl">
                Systems shipped to production
              </h2>
            </div>
            <Link
              to="/work"
              className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-medium text-[#9AA3B5] transition-colors hover:text-[#F4F6FA]"
            >
              View all {projects.length} projects
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          {/* Primary Featured Case Study */}
          {heroPrimary && (
            <SpotlightCard
              asButton
              onClick={() => openProject(heroPrimary, showcaseFlagships)}
              className="group mt-10 grid w-full lg:grid-cols-12"
            >
              <div className="lg:col-span-7">
                <ProjectVisual
                  src={heroPrimary.image}
                  alt={heroPrimary.imageAlt || heroPrimary.title}
                  title={heroPrimary.title}
                  subtitle={heroPrimary.category}
                  aspectClass="aspect-[4/3] lg:h-full lg:aspect-auto"
                />
              </div>
              <div className="flex flex-col justify-between p-6 sm:p-10 lg:col-span-5">
                <div>
                  <div className="flex flex-wrap items-center gap-x-2 font-mono text-xs uppercase tracking-[0.08em] text-[#9AA3B5]">
                    <span className="text-[#60A5FA]">{heroPrimary.category}</span>
                    <span>·</span>
                    <span className="tabular-nums">{heroPrimary.year}</span>
                    {heroPrimary.metric && (
                      <>
                        <span>·</span>
                        <span className="text-[#F4F6FA]">{heroPrimary.metric}</span>
                      </>
                    )}
                  </div>
                  <h3 className="mt-4 font-display text-3xl font-semibold tracking-tight text-[#F4F6FA]">
                    {heroPrimary.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#9AA3B5]">
                    {heroPrimary.tagline}
                  </p>
                  <p className="mt-4 font-mono text-xs text-[#646E82]">
                    {heroPrimary.stack.join(" · ")}
                  </p>
                </div>

                <div className="mt-8 inline-flex items-center gap-2 text-sm font-medium text-[#60A5FA]">
                  Read case study
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </div>
              </div>
            </SpotlightCard>
          )}

          {/* Secondary 2x2 Asymmetric Bento Grid */}
          <div className="mt-6 grid gap-6 md:grid-cols-2">
            {secondaryGrid.map((project) => (
              <SpotlightCard
                key={project.slug}
                asButton
                onClick={() => openProject(project, showcaseFlagships)}
                className="group flex flex-col"
              >
                <ProjectVisual
                  src={project.image}
                  alt={project.imageAlt || project.title}
                  title={project.title}
                  subtitle={project.category}
                  aspectClass="aspect-[4/3]"
                />
                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <div className="flex flex-wrap items-center gap-x-2 font-mono text-xs uppercase tracking-[0.08em] text-[#9AA3B5]">
                      <span className="text-[#60A5FA]">{project.category}</span>
                      <span>·</span>
                      <span className="tabular-nums">{project.year}</span>
                      {project.status && (
                        <>
                          <span>·</span>
                          <span
                            className={
                              project.status === "In Progress"
                                ? "text-[#93C5FD]"
                                : "text-[#D0D7E3]"
                            }
                          >
                            {project.status}
                          </span>
                        </>
                      )}
                    </div>
                    <h3 className="mt-2.5 font-display text-2xl font-semibold tracking-tight text-[#F4F6FA]">
                      {project.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#9AA3B5]">
                      {project.tagline}
                    </p>
                  </div>
                  <div className="mt-5 flex items-center justify-between gap-4 border-t border-white/[0.06] pt-4">
                    <span className="truncate font-mono text-xs text-[#646E82]">
                      {project.stack.slice(0, 3).join(" · ")}
                    </span>
                    <span className="inline-flex shrink-0 items-center gap-1 text-xs font-medium text-[#F4F6FA] group-hover:text-[#60A5FA]">
                      Inspect
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </span>
                  </div>
                </div>
              </SpotlightCard>
            ))}
          </div>
        </div>
      </section>

      {/* ── INTERACTIVE AI LAB PREVIEW ────────────────────────────── */}
      <section className="section-spacing border-y border-white/[0.08] bg-[#0B0D12]/60">
        <div className="site-container">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.12em] text-[#60A5FA]">
                Interactive AI Lab
              </p>
              <h2 className="mt-2 font-display text-3xl font-semibold tracking-[-0.025em] text-[#F4F6FA] sm:text-4xl">
                Test the systems directly in your browser
              </h2>
            </div>
            <Link
              to="/lab"
              className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-medium text-[#60A5FA] transition-colors hover:text-[#93C5FD]"
            >
              Open full workbench
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <SpotlightCard className="mt-10 bg-[#050608]">
            <div className="flex flex-col justify-between gap-6 p-6 sm:p-8 lg:flex-row lg:items-center">
              <div className="max-w-lg">
                <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.1em] text-[#60A5FA]">
                  <Sparkles className="h-4 w-4 shrink-0" />
                  <span>Everyday Tools · 100% Free · Private In-Browser</span>
                </div>
                <h3 className="mt-3 font-display text-2xl font-semibold tracking-tight text-[#F4F6FA]">
                  Practical utilities for daily work &amp; study
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#9AA3B5]">
                  No signup, no API cost, and nothing leaves your device. Summarize notices or PDFs,
                  polish emails and WhatsApp replies, check loan EMIs, or split shared bills.
                </p>
              </div>
              <div className="flex shrink-0 flex-wrap gap-2.5 lg:flex-nowrap">
                <Link
                  to="/lab?tab=everyday&tool=summarizer"
                  className="btn-primary min-h-[44px] whitespace-nowrap text-xs"
                >
                  Smart Summarizer
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
                <Link
                  to="/lab?tab=everyday&tool=polisher"
                  className="btn-secondary min-h-[44px] whitespace-nowrap text-xs"
                >
                  Message Polisher
                </Link>
                <Link
                  to="/lab?tab=everyday&tool=finance"
                  className="btn-secondary min-h-[44px] whitespace-nowrap text-xs"
                >
                  EMI &amp; Bill Split
                </Link>
              </div>
            </div>
          </SpotlightCard>

          <div className="mt-5 grid gap-5 md:grid-cols-2">
            {LAB_CARDS.map((card) => {
              const Icon = card.icon;
              return (
                <SpotlightCard key={card.title} className="bg-[#050608]">
                  <Link
                    to={card.to}
                    className="group flex h-full flex-col justify-between p-6 sm:p-7"
                  >
                    <div>
                      <div className="flex items-start justify-between gap-4">
                        <Icon className="h-5 w-5 text-[#3B82F6]" />
                        <ArrowUpRight className="h-4 w-4 text-[#646E82] transition-colors group-hover:text-[#60A5FA]" />
                      </div>
                      <p className="mt-5 font-mono text-[11px] uppercase tracking-[0.08em] text-[#646E82]">
                        {card.meta}
                      </p>
                      <h3 className="mt-1.5 font-display text-xl font-semibold text-[#F4F6FA]">
                        {card.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-[#9AA3B5]">{card.desc}</p>
                    </div>
                  </Link>
                </SpotlightCard>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── ENGINEERING PROCESS ───────────────────────────────────── */}
      <section className="section-spacing bg-[#050608]">
        <div className="site-container">
          <div className="max-w-xl">
            <p className="font-mono text-xs uppercase tracking-[0.12em] text-[#60A5FA]">
              How I Build
            </p>
            <h2 className="mt-2 font-display text-3xl font-semibold tracking-[-0.025em] text-[#F4F6FA] sm:text-4xl">
              From problem framing to production release
            </h2>
          </div>

          <div className="mt-12 grid gap-8 border-t border-white/[0.08] pt-10 sm:grid-cols-2 lg:grid-cols-4">
            {PROCESS_STEPS.map((step) => (
              <div key={step.num}>
                <p className="font-mono text-xs text-[#3B82F6] tabular-nums">{step.num}</p>
                <h3 className="mt-3 font-display text-xl font-semibold text-[#F4F6FA]">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#9AA3B5]">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CLOSING CTA ───────────────────────────────────────────── */}
      <section className="border-t border-white/[0.08] bg-[#0B0D12]/50 py-20 md:py-28">
        <div className="site-container flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-[0.12em] text-[#60A5FA]">
              Available for select work
            </p>
            <h2 className="mt-3 font-display text-3xl font-semibold tracking-[-0.03em] text-[#F4F6FA] sm:text-5xl">
              Let&apos;s build something durable.
            </h2>
            <p className="mt-4 max-w-[54ch] text-base text-[#9AA3B5]">
              Whether you need an AI product prototype, a custom web platform, or an agent workflow
              hardened for real users, send a brief in under a minute.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => openInquiry("Client Website")}
              className="btn-primary min-h-[44px] whitespace-nowrap"
            >
              Start a project
              <ArrowRight className="h-4 w-4" />
            </button>
            <a
              href="https://wa.me/918825714576?text=Hi%20Adithya%2C%20I%20would%20like%20to%20discuss%20an%20AI%20project."
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary min-h-[44px] whitespace-nowrap"
            >
              WhatsApp Direct
            </a>
          </div>
        </div>
      </section>
    </>
  );
}

export default function Index() {
  return (
    <Layout>
      <HomeContent />
    </Layout>
  );
}
