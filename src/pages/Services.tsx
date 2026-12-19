import { useState } from "react";
import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import { ArrowRight, ArrowUpRight, Check, Plus } from "lucide-react";
import { Layout } from "@/components/Layout";

const SERVICES = [
  {
    id: "multi-agent",
    category: "AI Agents & Automation",
    headline: "Multi-Agent AI Systems",
    tagline: "LangGraph · LangChain · Custom Agent Pipelines",
    description:
      "Architect systems where specialized agents collaborate under a deterministic supervisor — intake, retrieval, reasoning, safety checks, and structured output generation.",
    whatYouGet: [
      "Custom LangGraph supervisor architecture tailored to your workflow",
      "Typed state management and inter-agent routing rules",
      "Tool calling across databases, REST APIs, and search indices",
      "Streaming FastAPI backend with WebSocket updates",
      "Production deployment on Google Cloud Run or Railway",
    ],
    useCases: [
      "Customer support triage",
      "Document processing pipelines",
      "Clinical decision support",
      "HR screening workflows",
    ],
    tech: ["LangGraph", "LangChain", "FastAPI", "Python", "Cloud Run"],
    proof: "MediGuard V2 — 5-agent clinical system processing full patient traces in under 8s.",
  },
  {
    id: "rag",
    category: "Knowledge & Retrieval",
    headline: "RAG Systems & Knowledge Bases",
    tagline: "Pinecone · FAISS · Hybrid Vector Search",
    description:
      "Connect language models to your real documents, catalogs, and policy rules so every answer stays grounded in verifiable sources instead of guesswork.",
    whatYouGet: [
      "Ingestion pipeline for PDF, DOCX, CSV, and structured web data",
      "Chunking and embedding strategy tuned for your corpus",
      "Pinecone or FAISS vector indexing with metadata filters",
      "Hybrid vector and keyword recall tuning",
      "Automated refresh workflows via GitHub Actions",
    ],
    useCases: [
      "Internal knowledge assistants",
      "Product catalog Q&A",
      "Compliance & policy lookup",
      "Civic scheme eligibility verification",
    ],
    tech: ["Pinecone", "FAISS", "Bedrock Embeddings", "LangChain", "Supabase"],
    proof: "Urimai AI — deterministic evaluation across 64 government schemes and 199 clauses.",
  },
  {
    id: "llm-integration",
    category: "LLM Integration",
    headline: "LLM API & Guardrail Integration",
    tagline: "AWS Bedrock · Gemini API · OpenAI · Claude",
    description:
      "Embed reliable LLM capabilities into existing products with strict JSON schemas, retry logic, prompt injection defense, and cost-aware model routing.",
    whatYouGet: [
      "Model selection matrix balancing latency, accuracy, and token cost",
      "Structured JSON output schemas with runtime validation",
      "Versioned system prompt templates and guardrails",
      "Streaming UX and graceful error fallbacks",
      "Automated regression checks for prompt updates",
    ],
    useCases: [
      "Structured data extraction",
      "Intelligent summarization",
      "Bilingual translation pipelines",
      "Automated report drafting",
    ],
    tech: ["AWS Bedrock", "Gemini API", "OpenAI API", "Claude API", "TypeScript"],
    proof: "Production LLM integrations powering Aranya Farm Concierge and TownRise Intelligence.",
  },
  {
    id: "fullstack",
    category: "Full Stack Platforms",
    headline: "Full Stack AI Web Platforms",
    tagline: "React · Next.js · TypeScript · Supabase · Vercel",
    description:
      "End-to-end web products pairing fast, responsive interfaces with real databases, authentication, admin workflows, and integrated AI tools.",
    whatYouGet: [
      "Mobile-first React or Next.js frontend with accessible UI",
      "Supabase PostgreSQL schema, auth, and row-level security",
      "FastAPI or Express backend routes for AI workloads",
      "Real-time admin dashboard for inventory or content",
      "CI/CD setup and custom domain launch on Vercel",
    ],
    useCases: [
      "AI-assisted e-commerce stores",
      "Booking & dispatch platforms",
      "Interactive SaaS products",
      "Internal operations consoles",
    ],
    tech: ["Next.js", "React", "TypeScript", "Supabase", "Tailwind CSS"],
    proof: "aranyaorganicdairyfarm.com — 32 SKUs, grounded AI chat, live on custom domain.",
  },
  {
    id: "voice-tamil",
    category: "Voice & Tamil AI",
    headline: "Voice AI & Tamil Language Systems",
    tagline: "Whisper · Tamil NLP · Multilingual Pipelines",
    description:
      "Build voice-first and bilingual Tamil/English applications that serve regional audiences underserved by English-only AI tools.",
    whatYouGet: [
      "Whisper-based Tamil speech-to-text pipelines",
      "Domain glossary normalization bridging spoken phrasing to policy terms",
      "Bilingual Tamil and English conversational interfaces",
      "WhatsApp and web audio intake flows",
    ],
    useCases: [
      "Civic scheme voice guidance",
      "Regional customer support",
      "Voice-enabled ordering",
      "Interview communication coaching",
    ],
    tech: ["Whisper", "Tamil NLP", "Gemini API", "LangGraph", "FastAPI"],
    proof: "Urimai AI & SkillSpeak — 42-term Tamil glossary and interview phrasing console.",
  },
  {
    id: "data-analytics",
    category: "Data & Automation",
    headline: "Data Pipelines & Workflow Automation",
    tagline: "Python · GitHub Actions · Scheduled ETL",
    description:
      "Automate repetitive collection, scoring, and reporting workflows with serverless cron jobs, clean APIs, and actionable notifications.",
    whatYouGet: [
      "Scheduled nightly or weekly ingestion jobs",
      "Data normalization and anomaly detection scripts",
      "Clean dashboards or CSV/PDF stakeholder exports",
      "Automated email or WhatsApp threshold alerts",
    ],
    useCases: [
      "Geospatial corridor indexing",
      "Inventory & low-stock alerts",
      "Automated outreach dispatches",
      "Market & competitor monitoring",
    ],
    tech: ["Python", "GitHub Actions", "Supabase", "Pandas", "Brevo API"],
    proof: "TownRise Intelligence — nightly OpenStreetMap spatial indexing pipeline.",
  },
  {
    id: "ecommerce-ai",
    category: "Commerce Engineering",
    headline: "D2C Storefronts & WhatsApp Checkout",
    tagline: "Catalog UI · Stock Tracking · Grounded Support",
    description:
      "Custom commerce platforms designed for fast mobile browsing and frictionless WhatsApp order completion without bloated storefront themes.",
    whatYouGet: [
      "High-contrast catalog UI with category filtering",
      "Cart serialization into structured WhatsApp orders",
      "Low-stock alerts and mobile admin pricing tools",
      "Product-grounded Q&A assistant for round-the-clock buyers",
    ],
    useCases: [
      "Organic food & D2C farms",
      "Artisanal leather & craft brands",
      "Local retail moving online",
      "Service & travel booking desks",
    ],
    tech: ["Next.js", "Supabase", "WhatsApp API", "Vercel", "JSON-LD"],
    proof: "Delivered live storefronts for Aranya Organic Dairy, Dino Leathers, and SR Travels.",
  },
  {
    id: "mlops",
    category: "Deployment & Quality",
    headline: "MLOps & Production Hardening",
    tagline: "Docker · Cloud Run · CI/CD · Evaluations",
    description:
      "Take fragile prototypes into reliable production deployments with containerized APIs, reverse-proxy routing, health checks, and automated eval suites.",
    whatYouGet: [
      "Optimized Docker containers and environment configuration",
      "GitHub Actions test, lint, and deploy workflows",
      "Edge reverse-proxy setup to eliminate CORS and DNS issues",
      "Structured output checks and API health monitors",
    ],
    useCases: [
      "Productionizing notebook prototypes",
      "Adding CI/CD to growing repositories",
      "Hardening LLM latency & auth flows",
      "Migrating hosting to Cloud Run",
    ],
    tech: ["Docker", "GitHub Actions", "Google Cloud Run", "FastAPI", "Vitest"],
    proof: "MediGuard V2 — zero-downtime edge proxy routing and dual-header JWT validation.",
  },
];

export function Services() {
  const [activeId, setActiveId] = useState<string | null>(SERVICES[0].id);

  return (
    <Layout>
      <Helmet>
        <title>Services — Adithya Kuppusamy</title>
        <meta
          name="description"
          content="Applied AI engineering services — multi-agent architectures, RAG systems, LLM integration, Tamil voice AI, full-stack platforms, and production deployment."
        />
      </Helmet>

      <section className="bg-[#050608] pb-20 pt-14 md:pb-28 md:pt-20">
        <div className="site-container">
          <div className="max-w-2xl border-b border-white/[0.08] pb-10">
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#60A5FA]">
              Services
            </p>
            <h1 className="mt-3 font-display text-4xl font-semibold tracking-[-0.03em] text-[#F4F6FA] sm:text-5xl">
              Engineering services backed by shipped systems
            </h1>
            <p className="mt-4 text-base leading-relaxed text-[#9AA3B5]">
              Eight focused capabilities spanning multi-agent workflows, grounded RAG pipelines,
              bilingual AI, and full-stack product delivery.
            </p>
          </div>

          <div className="mt-10 divide-y divide-white/[0.08] border-y border-white/[0.08]">
            {SERVICES.map((service, idx) => {
              const expanded = activeId === service.id;
              return (
                <div key={service.id} id={service.id}>
                  <button
                    type="button"
                    aria-expanded={expanded}
                    onClick={() => setActiveId(expanded ? null : service.id)}
                    className="flex min-h-[76px] w-full items-center justify-between gap-4 py-6 text-left transition-colors hover:bg-[#0B0D12]/60"
                  >
                    <div className="flex items-start gap-5 sm:items-center">
                      <span className="font-mono text-xs text-[#3B82F6] tabular-nums">
                        {String(idx + 1).padStart(2, "0")}
                      </span>
                      <div>
                        <h2 className="font-display text-xl font-semibold text-[#F4F6FA] sm:text-2xl">
                          {service.headline}
                        </h2>
                        <p className="mt-1 font-mono text-xs text-[#646E82]">{service.tagline}</p>
                      </div>
                    </div>

                    <span
                      aria-hidden="true"
                      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-white/10 text-[#9AA3B5] transition-transform duration-200 ${
                        expanded ? "rotate-45 border-[#3B82F6] text-[#60A5FA]" : ""
                      }`}
                    >
                      <Plus className="h-4 w-4" />
                    </span>
                  </button>

                  {expanded && (
                    <div className="grid gap-8 pb-8 pl-0 pt-2 sm:pl-9 lg:grid-cols-3">
                      <div className="space-y-4">
                        <p className="text-sm leading-relaxed text-[#CBD5E1]">
                          {service.description}
                        </p>
                        <div className="border-t border-white/[0.08] pt-4">
                          <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#60A5FA]">
                            Proof of Work
                          </p>
                          <p className="mt-1.5 text-sm text-[#9AA3B5]">{service.proof}</p>
                        </div>
                        <p className="font-mono text-xs text-[#646E82]">
                          {service.tech.join(" · ")}
                        </p>
                      </div>

                      <div>
                        <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#646E82]">
                          Deliverables
                        </p>
                        <ul className="mt-3 space-y-2.5">
                          {service.whatYouGet.map((item) => (
                            <li key={item} className="flex items-start gap-2.5 text-sm text-[#D0D7E3]">
                              <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#3B82F6]" />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="flex flex-col justify-between gap-6">
                        <div>
                          <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#646E82]">
                            Common Use Cases
                          </p>
                          <ul className="mt-3 divide-y divide-white/[0.06]">
                            {service.useCases.map((uc) => (
                              <li key={uc} className="py-2 text-sm text-[#9AA3B5]">
                                {uc}
                              </li>
                            ))}
                          </ul>
                        </div>

                        <a
                          href={`mailto:adithyaadhi0805@gmail.com?subject=${encodeURIComponent(`Service Inquiry — ${service.headline}`)}`}
                          className="btn-primary w-full justify-center text-sm"
                        >
                          Discuss this scope
                          <ArrowUpRight className="h-4 w-4" />
                        </a>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Closing Engagement Block */}
          <div className="mt-16 flex flex-col items-start justify-between gap-8 rounded-2xl border border-white/[0.08] bg-[#0B0D12] p-8 sm:p-10 lg:flex-row lg:items-center">
            <div className="max-w-xl">
              <p className="font-mono text-xs uppercase tracking-[0.12em] text-[#60A5FA]">
                Start a Conversation
              </p>
              <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-[#F4F6FA]">
                Have a concrete bottleneck AI can solve?
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#9AA3B5]">
                Send the workflow problem — not a spec sheet. I will reply with what is feasible,
                estimated build effort, and honest trade-offs.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link to="/contact" className="btn-primary">
                Contact form
                <ArrowRight className="h-4 w-4" />
              </Link>
              <a
                href="https://wa.me/918825714576?text=Hi%20Adithya%2C%20I%20have%20an%20AI%20project%20inquiry."
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary"
              >
                WhatsApp Direct
              </a>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}

export default Services;
