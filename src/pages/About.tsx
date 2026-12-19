import { Helmet } from "react-helmet-async";
import { ArrowUpRight } from "lucide-react";
import { Layout } from "@/components/Layout";
import { BuilderJourney } from "@/components/BuilderJourney";

const SKILL_COLUMNS = [
  {
    category: "AI & Agents",
    skills: ["LangGraph", "LangChain", "RAG Pipelines", "Pinecone", "AWS Bedrock", "Gemini API"],
  },
  {
    category: "Backend",
    skills: ["Python", "FastAPI", "Node.js", "Supabase", "PostgreSQL", "GitHub Actions"],
  },
  {
    category: "Frontend",
    skills: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Framer Motion", "WebGL"],
  },
  {
    category: "Cloud & Ops",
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

export default function About() {
  return (
    <Layout>
      <Helmet>
        <title>About — Adithya Kuppusamy</title>
        <meta
          name="description"
          content="Creative Technologist and AI Product Builder from Tamil Nadu, India. Designing multi-agent architectures, RAG platforms, and production web software."
        />
      </Helmet>

      <section className="bg-[#050608] pb-20 pt-14 md:pb-28 md:pt-20">
        <div className="site-container">
          {/* Identity & Narrative Split */}
          <div className="grid gap-12 border-b border-white/[0.08] pb-16 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#60A5FA]">
                About
              </p>
              <h1 className="mt-3 font-display text-4xl font-semibold tracking-tight text-[#F4F6FA]">
                Adithya Kuppusamy
              </h1>
              <p className="mt-2 text-sm text-[#9AA3B5]">
                Creative Technologist &amp; AI Product Builder · Tamil Nadu, India
              </p>

              <div className="mt-8 divide-y divide-white/[0.08] border-y border-white/[0.08]">
                {SOCIAL_LINKS.map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    target={link.href.startsWith("http") ? "_blank" : undefined}
                    rel={link.href.startsWith("http") ? "noopener noreferrer" : undefined}
                    className="flex min-h-[48px] items-center justify-between text-sm text-[#9AA3B5] transition-colors hover:text-[#F4F6FA]"
                  >
                    <span>{link.label}</span>
                    <ArrowUpRight className="h-4 w-4 text-[#646E82]" />
                  </a>
                ))}
              </div>
            </div>

            <div className="space-y-6 lg:col-span-8 lg:pl-8">
              <p className="font-display text-2xl font-medium leading-snug tracking-tight text-[#F4F6FA] sm:text-3xl">
                I build AI systems and web products that solve real operational gaps — not fragile
                weekend demos.
              </p>
              <p className="max-w-[66ch] text-base leading-relaxed text-[#9AA3B5]">
                I graduated with a B.Tech in AI &amp; Data Science in 2025 from a small town in
                Tamil Nadu better known for leather workshops than software engineering. Every
                flagship project I have built came from friction I saw firsthand: fragmented medical
                intake, dense government welfare PDFs, and regional businesses stuck managing orders
                inside raw chat threads.
              </p>
              <p className="max-w-[66ch] text-base leading-relaxed text-[#9AA3B5]">
                My focus sits at the intersection of applied AI architecture and high-craft product
                design — combining LangGraph agents, deterministic guardrails, bilingual NLP, and
                fast modern interfaces. I am open to full-time AI/ML product engineering roles and
                select client engagements.
              </p>
            </div>
          </div>

          {/* Builder Journey */}
          <div className="border-b border-white/[0.08] py-16">
            <p className="font-mono text-xs uppercase tracking-[0.12em] text-[#60A5FA]">
              Timeline
            </p>
            <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-[#F4F6FA]">
              The builder journey (2021–2026)
            </h2>
            <div className="mt-8">
              <BuilderJourney />
            </div>
          </div>

          {/* Technical Matrix */}
          <div className="grid border-b border-white/[0.08] sm:grid-cols-2 lg:grid-cols-4">
            {SKILL_COLUMNS.map((col, idx) => (
              <div
                key={col.category}
                className={`py-10 ${
                  idx < SKILL_COLUMNS.length - 1 ? "lg:border-r lg:border-white/[0.08] lg:pr-8" : ""
                } ${idx > 0 ? "lg:pl-8" : ""}`}
              >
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
              </div>
            ))}
          </div>

          {/* Certifications Ledger */}
          <div className="pt-16">
            <p className="font-mono text-xs uppercase tracking-[0.12em] text-[#60A5FA]">
              Credentials
            </p>
            <h2 className="mt-2 font-display text-2xl font-semibold tracking-tight text-[#F4F6FA]">
              Certifications &amp; training
            </h2>
            <div className="mt-8 grid gap-x-10 gap-y-4 sm:grid-cols-2">
              {CERTIFICATIONS.map((cert) => (
                <div
                  key={cert.title}
                  className="flex items-baseline justify-between gap-4 border-b border-white/[0.08] pb-3"
                >
                  <span className="text-sm font-medium text-[#F4F6FA]">{cert.title}</span>
                  <span className="shrink-0 font-mono text-xs text-[#646E82]">{cert.issuer}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}
