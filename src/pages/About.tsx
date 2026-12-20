import { useEffect, useRef, useState } from "react";
import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, ArrowUpRight, Pause, Play } from "lucide-react";
import { Layout } from "@/components/Layout";
import { ShaderHeroCanvas } from "@/components/ShaderHeroCanvas";
import { AboutKineticBand } from "@/components/AboutKineticBand";
import { BuilderJourney } from "@/components/BuilderJourney";
import { SpotlightCard } from "@/components/SpotlightCard";
import { useStudioModals } from "@/components/StudioModalContext";
import { BrandMark } from "@/components/Logo";
import { TRANSITION_EASE } from "@/lib/motion";
import aboutKineticCoreImg from "@/assets/images/about_kinetic_core_1797772494781.jpg";

const LOOP_PRINCIPLES = [
  {
    num: "01",
    title: "Frame",
    corner: { x: -18, y: -14 },
    desc: "Pinpoint real friction worth solving — not flashy prompts without a user workflow behind them.",
  },
  {
    num: "02",
    title: "Architect",
    corner: { x: 18, y: -14 },
    desc: "Wrap probabilistic models in typed schemas, deterministic rules, and resilient edge routing.",
  },
  {
    num: "03",
    title: "Ship",
    corner: { x: -18, y: 14 },
    desc: "Craft responsive interfaces with fast load times, clear hierarchy, and zero dead states.",
  },
  {
    num: "04",
    title: "Iterate",
    corner: { x: 18, y: 14 },
    desc: "Trace real usage, tighten bottlenecks, and feed every lesson straight back into the next loop.",
  },
];

const SKILL_COLUMNS = [
  {
    category: "AI & Agents",
    corner: { x: -16, y: -12 },
    skills: ["LangGraph", "LangChain", "RAG Pipelines", "Pinecone", "AWS Bedrock", "Gemini API"],
  },
  {
    category: "Backend",
    corner: { x: -8, y: -14 },
    skills: ["Python", "FastAPI", "Node.js", "Supabase", "PostgreSQL", "GitHub Actions"],
  },
  {
    category: "Frontend",
    corner: { x: 8, y: 14 },
    skills: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Framer Motion", "WebGL"],
  },
  {
    category: "Cloud & Ops",
    corner: { x: 16, y: 12 },
    skills: ["Google Cloud Run", "AWS EC2", "Vercel", "Railway", "Docker", "Edge Proxies"],
  },
];

const CERTIFICATIONS = [
  { title: "AWS re/Start", issuer: "Amazon Web Services" },
  { title: "Data Science Simulation", issuer: "Boston Consulting Group" },
  { title: "Prompt Engineering", issuer: "Internshala" },
  { title: "LangGraph Orchestration", issuer: "Applied Systems" },
  { title: "RAG Pipeline Engineering", issuer: "Applied Systems" },
  { title: "Networking Essentials", issuer: "Cisco" },
  { title: "Entry-Level Python", issuer: "Cisco" },
  { title: "Data Visualisation", issuer: "Tata" },
];

const SOCIAL_LINKS = [
  { label: "GitHub", href: "https://github.com/Adithya0805" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/adithya-kuppusamy-76baab204/" },
  { label: "Email", href: "mailto:adithyaadhi0805@gmail.com" },
  { label: "WhatsApp", href: "https://wa.me/918825714576" },
];

function AboutContent() {
  const { openInquiry } = useStudioModals();
  const prefersReducedMotion = useReducedMotion();
  const heroRef = useRef<HTMLElement | null>(null);

  const [motionPaused, setMotionPaused] = useState(false);
  const [activeLoopIdx, setActiveLoopIdx] = useState(0);
  const [certView, setCertView] = useState<"loop" | "grid">("loop");

  const isLoopActive = !motionPaused && !prefersReducedMotion;

  // Cycle the 4-corner principle loop smoothly
  useEffect(() => {
    if (!isLoopActive) return;
    const id = window.setInterval(() => {
      setActiveLoopIdx((prev) => (prev + 1) % LOOP_PRINCIPLES.length);
    }, 2600);
    return () => window.clearInterval(id);
  }, [isLoopActive]);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  const gyroY = useTransform(scrollYProgress, [0, 1], isLoopActive ? [0, 48] : [0, 0]);
  const copyDrift = useTransform(scrollYProgress, [0, 1], isLoopActive ? [0, 18] : [0, 0]);

  const certTop = [...CERTIFICATIONS.slice(0, 4), ...CERTIFICATIONS.slice(0, 4)];
  const certBottom = [...CERTIFICATIONS.slice(4), ...CERTIFICATIONS.slice(4)];

  return (
    <div className={motionPaused ? "motion-paused" : ""}>
      <Helmet>
        <title>About — Adithya Kuppusamy</title>
        <meta
          name="description"
          content="Creative Technologist and AI Product Builder from Tamil Nadu, India. Explore the kinetic builder journey, principles, stack, and certifications of Adithya Kuppusamy."
        />
      </Helmet>

      {/* ── KINETIC 4-CORNER HERO ─────────────────────────────────── */}
      <section
        ref={heroRef}
        className="relative overflow-hidden border-b border-white/[0.08] bg-[#050608]"
      >
        <ShaderHeroCanvas intensity={motionPaused ? 0.25 : 0.72} />

        <div className="site-container relative z-10 pb-16 pt-12 md:pb-24 md:pt-20">
          {/* Top Corners Row */}
          <div className="flex flex-wrap items-start justify-between gap-4">
            {/* Top-Left Slide */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0.01, x: -42, y: -22 }}
              animate={{ opacity: 1, x: 0, y: 0 }}
              transition={{ duration: 0.65, ease: TRANSITION_EASE }}
              className="flex items-center gap-3"
            >
              <BrandMark size={30} />
              <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#60A5FA]">
                About · Tamil Nadu, India
              </p>
            </motion.div>

            {/* Top-Right Slide — Loop Control */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0.01, x: 42, y: -22 }}
              animate={{ opacity: 1, x: 0, y: 0 }}
              transition={{ duration: 0.65, delay: 0.06, ease: TRANSITION_EASE }}
            >
              <button
                type="button"
                onClick={() => setMotionPaused((p) => !p)}
                aria-pressed={motionPaused}
                className="inline-flex min-h-[44px] items-center gap-2 whitespace-nowrap rounded-lg border border-white/[0.14] bg-[#0B0D12]/80 px-4 font-mono text-xs text-[#D0D7E3] backdrop-blur-md transition-colors hover:border-[#3B82F6] hover:text-[#F4F6FA]"
              >
                {motionPaused ? (
                  <>
                    <Play className="h-3.5 w-3.5 text-[#60A5FA]" />
                    <span>Resume motion</span>
                  </>
                ) : (
                  <>
                    <Pause className="h-3.5 w-3.5 text-[#60A5FA]" />
                    <span>Pause motion</span>
                  </>
                )}
              </button>
            </motion.div>
          </div>

          {/* Main Hero Split — Bottom-Left & Bottom-Right Corner Slides */}
          <div className="mt-10 grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
            {/* Bottom-Left Slide */}
            <motion.div
              style={{ y: copyDrift }}
              initial={prefersReducedMotion ? false : { opacity: 0.01, x: -46, y: 28 }}
              animate={{ opacity: 1, x: 0, y: 0 }}
              transition={{ duration: 0.72, delay: 0.1, ease: TRANSITION_EASE }}
              className="lg:col-span-6"
            >
              <h1 className="font-display text-4xl font-semibold leading-[1.04] tracking-[-0.03em] text-[#F4F6FA] sm:text-5xl lg:text-[60px]">
                Adithya Kuppusamy
              </h1>
              <p className="mt-4 font-display text-xl font-medium leading-snug text-[#D0D7E3] sm:text-2xl">
                I build AI systems and web products in a continuous loop of framing, shipping, and
                refining.
              </p>
              <p className="mt-4 max-w-[54ch] text-base leading-relaxed text-[#9AA3B5]">
                Creative Technologist &amp; AI Product Builder turning messy operational problems
                into reliable multi-agent architectures, bilingual NLP tools, and fast production
                software.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => openInquiry("AI Product")}
                  className="btn-primary min-h-[44px] whitespace-nowrap"
                >
                  Start a project
                  <ArrowRight className="h-4 w-4" />
                </button>
                <Link to="/lab" className="btn-secondary min-h-[44px] whitespace-nowrap">
                  Explore AI Lab
                </Link>
              </div>

              <div className="mt-8 grid grid-cols-2 gap-x-8 divide-y divide-white/[0.08] border-y border-white/[0.08] sm:grid-cols-4 sm:divide-y-0">
                {SOCIAL_LINKS.map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    target={link.href.startsWith("http") ? "_blank" : undefined}
                    rel={link.href.startsWith("http") ? "noopener noreferrer" : undefined}
                    className="group flex min-h-[48px] items-center justify-between gap-2 text-sm text-[#9AA3B5] transition-colors hover:text-[#F4F6FA]"
                  >
                    <span>{link.label}</span>
                    <ArrowUpRight className="h-3.5 w-3.5 text-[#646E82] transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#60A5FA]" />
                  </a>
                ))}
              </div>
            </motion.div>

            {/* Bottom-Right Slide — Suspended Orbital Gyroscope */}
            <motion.div
              style={{ y: gyroY }}
              initial={prefersReducedMotion ? false : { opacity: 0.01, x: 48, y: 30 }}
              animate={{ opacity: 1, x: 0, y: 0 }}
              transition={{ duration: 0.78, delay: 0.14, ease: TRANSITION_EASE }}
              className="flex items-center justify-center lg:col-span-6"
            >
              <div className="relative aspect-square w-full max-w-[440px] p-5 sm:p-8">
                {/* Outer clockwise hairline orbit */}
                <div
                  aria-hidden="true"
                  className="about-orbit-cw pointer-events-none absolute inset-0 rounded-full border border-white/[0.08]"
                >
                  <span className="absolute left-1/2 top-0 h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#3B82F6]" />
                </div>

                {/* Inner counter-clockwise dashed orbit */}
                <div
                  aria-hidden="true"
                  className="about-orbit-ccw pointer-events-none absolute inset-3 rounded-full border border-dashed border-[#3B82F6]/30 sm:inset-5"
                >
                  <span className="absolute bottom-0 left-1/2 h-1.5 w-1.5 -translate-x-1/2 translate-y-1/2 rounded-full bg-[#93C5FD]" />
                </div>

                {/* Levitating Studio Gyroscope Frame */}
                <div className="about-float relative h-full w-full overflow-hidden rounded-full border border-white/[0.12] bg-[#0B0D12] shadow-[0_30px_90px_rgba(37,99,235,0.16)]">
                  <img
                    src={aboutKineticCoreImg}
                    alt="Three concentric matte black aluminum and smoked optical glass gyroscope rings with electric cobalt rim lighting"
                    loading="eager"
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover object-center"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 rounded-full"
                    style={{
                      background:
                        "radial-gradient(circle at 50% 50%, transparent 55%, rgba(5,6,8,0.52) 100%)",
                    }}
                  />
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── DUAL COUNTER-SCROLLING LOOP BAND ──────────────────────── */}
      <AboutKineticBand paused={motionPaused} />

      {/* ── ORIGIN STORY + 4-CORNER ITERATIVE LOOP ────────────────── */}
      <section className="section-spacing overflow-hidden border-b border-white/[0.08] bg-[#050608]">
        <div className="site-container">
          <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0.92, x: -20, y: -12 }}
              whileInView={{ opacity: 1, x: 0, y: 0 }}
              viewport={{ once: true, amount: "some" }}
              transition={{ duration: 0.45, ease: TRANSITION_EASE }}
              className="space-y-5 lg:col-span-5"
            >
              <p className="font-mono text-xs uppercase tracking-[0.12em] text-[#60A5FA]">
                Origin &amp; Craft
              </p>
              <h2 className="font-display text-3xl font-semibold leading-tight tracking-[-0.025em] text-[#F4F6FA] sm:text-4xl">
                Built from real operational gaps, not templates.
              </h2>
              <p className="text-base leading-relaxed text-[#9AA3B5]">
                I graduated with a B.Tech in AI &amp; Data Science in 2025 from a small town in
                Tamil Nadu better known for leather workshops than software engineering. Every
                flagship project I have built came from friction I saw firsthand: fragmented medical
                intake, dense government welfare PDFs, and regional businesses stuck managing orders
                inside raw chat threads.
              </p>
              <p className="text-base leading-relaxed text-[#9AA3B5]">
                My focus sits at the intersection of applied AI architecture and high-craft product
                design — combining LangGraph agents, deterministic guardrails, bilingual NLP, and
                fast modern interfaces. I am open to full-time AI/ML product engineering roles and
                select client engagements.
              </p>
            </motion.div>

            {/* 4-Corner Converging Continuous Loop Grid */}
            <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
              {LOOP_PRINCIPLES.map((step, idx) => {
                const isActive = idx === activeLoopIdx;
                return (
                  <motion.div
                    key={step.num}
                    initial={
                      prefersReducedMotion
                        ? false
                        : { opacity: 0.92, x: step.corner.x, y: step.corner.y }
                    }
                    whileInView={{ opacity: 1, x: 0, y: 0 }}
                    viewport={{ once: true, amount: "some" }}
                    transition={{ duration: 0.45, delay: idx * 0.05, ease: TRANSITION_EASE }}
                  >
                    <SpotlightCard
                      asButton
                      onClick={() => setActiveLoopIdx(idx)}
                      className={`flex h-full w-full flex-col justify-between p-6 transition-colors ${
                        isActive ? "border-[#3B82F6]/70 bg-[#0F1420]" : "bg-[#0B0D12]"
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span
                          className={`font-mono text-xs tabular-nums ${
                            isActive ? "text-[#60A5FA]" : "text-[#646E82]"
                          }`}
                        >
                          {step.num}
                        </span>
                        <span className="font-mono text-[10px] uppercase tracking-[0.1em] text-[#646E82]">
                          {isActive ? "Active loop" : "Step"}
                        </span>
                      </div>
                      <h3 className="mt-5 font-display text-2xl font-semibold text-[#F4F6FA]">
                        {step.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-[#9AA3B5]">{step.desc}</p>
                    </SpotlightCard>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* ── BUILDER JOURNEY TIMELINE ──────────────────────────────── */}
      <section className="section-spacing overflow-hidden border-b border-white/[0.08] bg-[#0B0D12]/40">
        <div className="site-container">
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0.92, x: -20, y: -10 }}
            whileInView={{ opacity: 1, x: 0, y: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.45, ease: TRANSITION_EASE }}
          >
            <p className="font-mono text-xs uppercase tracking-[0.12em] text-[#60A5FA]">
              Timeline
            </p>
            <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-[#F4F6FA] sm:text-4xl">
              The builder journey (2021–2026)
            </h2>
          </motion.div>

          <div className="mt-10">
            <BuilderJourney />
          </div>
        </div>
      </section>

      {/* ── 4-CORNER TECHNICAL STACK MATRIX ───────────────────────── */}
      <section className="section-spacing overflow-hidden border-b border-white/[0.08] bg-[#050608]">
        <div className="site-container">
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0.92, x: 20, y: -10 }}
            whileInView={{ opacity: 1, x: 0, y: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.45, ease: TRANSITION_EASE }}
            className="max-w-xl"
          >
            <p className="font-mono text-xs uppercase tracking-[0.12em] text-[#60A5FA]">
              Technical Stack
            </p>
            <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-[#F4F6FA] sm:text-4xl">
              Tools I ship production work with
            </h2>
          </motion.div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {SKILL_COLUMNS.map((col, idx) => (
              <motion.div
                key={col.category}
                initial={
                  prefersReducedMotion
                    ? false
                    : { opacity: 0.92, x: col.corner.x, y: col.corner.y }
                }
                whileInView={{ opacity: 1, x: 0, y: 0 }}
                viewport={{ once: true, amount: "some" }}
                transition={{ duration: 0.45, delay: idx * 0.04, ease: TRANSITION_EASE }}
                className="relative"
              >
                <SpotlightCard className="h-full p-6">
                  <p className="font-mono text-xs uppercase tracking-[0.1em] text-[#60A5FA]">
                    {col.category}
                  </p>
                  <ul className="mt-4 divide-y divide-white/[0.06]">
                    {col.skills.map((skill) => (
                      <li key={skill} className="py-2.5 text-sm text-[#D0D7E3]">
                        {skill}
                      </li>
                    ))}
                  </ul>
                </SpotlightCard>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CERTIFICATIONS — INFINITE LOOP STREAM OR GRID ─────────── */}
      <section className="section-spacing overflow-hidden border-b border-white/[0.08] bg-[#0B0D12]/45">
        <div className="site-container">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.12em] text-[#60A5FA]">
                Credentials
              </p>
              <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-[#F4F6FA]">
                Certifications &amp; training
              </h2>
            </div>

            <div
              role="tablist"
              aria-label="Credentials display mode"
              className="inline-flex self-start rounded-lg border border-white/[0.1] bg-[#050608] p-0.5 sm:self-auto"
            >
              <button
                type="button"
                role="tab"
                aria-selected={certView === "loop"}
                onClick={() => setCertView("loop")}
                className={`min-h-[38px] whitespace-nowrap rounded-md px-3.5 text-xs font-medium transition-colors ${
                  certView === "loop"
                    ? "bg-[#2563EB] text-[#F4F6FA]"
                    : "text-[#9AA3B5] hover:text-[#F4F6FA]"
                }`}
              >
                Loop Stream
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={certView === "grid"}
                onClick={() => setCertView("grid")}
                className={`min-h-[38px] whitespace-nowrap rounded-md px-3.5 text-xs font-medium transition-colors ${
                  certView === "grid"
                    ? "bg-[#2563EB] text-[#F4F6FA]"
                    : "text-[#9AA3B5] hover:text-[#F4F6FA]"
                }`}
              >
                All {CERTIFICATIONS.length} Grid
              </button>
            </div>
          </div>
        </div>

        {certView === "loop" ? (
          <div className="relative mt-10 overflow-hidden py-2">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 left-0 z-10 w-12 sm:w-28"
              style={{
                background: "linear-gradient(90deg, #050608 0%, rgba(5,6,8,0) 100%)",
              }}
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 right-0 z-10 w-12 sm:w-28"
              style={{
                background: "linear-gradient(270deg, #050608 0%, rgba(5,6,8,0) 100%)",
              }}
            />

            <div className="marquee-track flex gap-4 pr-4">
              {certTop.map((cert, idx) => (
                <div
                  key={`top-${cert.title}-${idx}`}
                  className="flex min-w-[270px] flex-col justify-between rounded-xl border border-white/[0.08] bg-[#050608] p-5 transition-colors hover:border-[#3B82F6]/45 sm:min-w-[310px]"
                >
                  <p className="font-mono text-[10px] uppercase tracking-[0.1em] text-[#60A5FA]">
                    {cert.issuer}
                  </p>
                  <p className="mt-2 font-display text-lg font-semibold text-[#F4F6FA]">
                    {cert.title}
                  </p>
                </div>
              ))}
            </div>

            <div className="marquee-track-reverse mt-4 flex gap-4 pr-4">
              {certBottom.map((cert, idx) => (
                <div
                  key={`bot-${cert.title}-${idx}`}
                  className="flex min-w-[270px] flex-col justify-between rounded-xl border border-white/[0.08] bg-[#050608] p-5 transition-colors hover:border-[#3B82F6]/45 sm:min-w-[310px]"
                >
                  <p className="font-mono text-[10px] uppercase tracking-[0.1em] text-[#60A5FA]">
                    {cert.issuer}
                  </p>
                  <p className="mt-2 font-display text-lg font-semibold text-[#F4F6FA]">
                    {cert.title}
                  </p>
                </div>
              ))}
            </div>
          </div>
        ) : (
          <div className="site-container mt-10 grid gap-x-10 gap-y-4 sm:grid-cols-2">
            {CERTIFICATIONS.map((cert) => (
              <div
                key={cert.title}
                className="flex items-baseline justify-between gap-4 border-b border-white/[0.08] pb-3.5"
              >
                <span className="text-sm font-medium text-[#F4F6FA]">{cert.title}</span>
                <span className="shrink-0 font-mono text-xs text-[#646E82]">{cert.issuer}</span>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* ── CLOSING CTA ───────────────────────────────────────────── */}
      <section className="overflow-hidden bg-[#050608] py-20 md:py-24">
        <div className="site-container flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-end">
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0.92, x: -20, y: 12 }}
            whileInView={{ opacity: 1, x: 0, y: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.45, ease: TRANSITION_EASE }}
            className="max-w-2xl"
          >
            <p className="font-mono text-xs uppercase tracking-[0.12em] text-[#60A5FA]">
              Ready for the next build
            </p>
            <h2 className="mt-3 font-display text-3xl font-semibold tracking-[-0.03em] text-[#F4F6FA] sm:text-5xl">
              Let&apos;s put your idea in motion.
            </h2>
            <p className="mt-4 max-w-[54ch] text-base text-[#9AA3B5]">
              Reach out for AI engineering roles, multi-agent prototypes, or high-craft client web
              platforms.
            </p>
          </motion.div>

          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0.92, x: 20, y: 12 }}
            whileInView={{ opacity: 1, x: 0, y: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.45, ease: TRANSITION_EASE }}
            className="flex flex-wrap gap-3"
          >
            <button
              type="button"
              onClick={() => openInquiry("AI Product")}
              className="btn-primary min-h-[44px] whitespace-nowrap"
            >
              Start a project
              <ArrowRight className="h-4 w-4" />
            </button>
            <Link to="/work" className="btn-secondary min-h-[44px] whitespace-nowrap">
              View selected work
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}

export default function About() {
  return (
    <Layout>
      <AboutContent />
    </Layout>
  );
}
