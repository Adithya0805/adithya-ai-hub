interface AboutKineticBandProps {
  paused?: boolean;
}

const UPPER_TRACK = [
  "Applied AI Systems",
  "Multi-Agent Graphs",
  "Bilingual Tamil NLP",
  "Creative Technology",
  "Production Web Platforms",
  "Deterministic Guardrails",
];

const LOWER_TRACK = [
  "LangGraph",
  "AWS Bedrock",
  "FastAPI",
  "React & Next.js",
  "TypeScript",
  "Pinecone RAG",
  "Framer Motion",
  "Vercel Edge",
];

export function AboutKineticBand({ paused = false }: AboutKineticBandProps) {
  const upperRepeated = [...UPPER_TRACK, ...UPPER_TRACK];
  const lowerRepeated = [...LOWER_TRACK, ...LOWER_TRACK];

  return (
    <div
      className={`relative overflow-hidden border-y border-white/[0.08] bg-[#0B0D12]/65 py-6 ${
        paused ? "motion-paused" : ""
      }`}
      aria-label="Continuous disciplines and engineering stack stream"
    >
      {/* Subtle side vignette masks */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 sm:w-28"
        style={{
          background: "linear-gradient(90deg, #050608 0%, rgba(5,6,8,0) 100%)",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 sm:w-28"
        style={{
          background: "linear-gradient(270deg, #050608 0%, rgba(5,6,8,0) 100%)",
        }}
      />

      {/* Row 1 — glides left */}
      <div className="marquee-track flex items-center gap-10 pr-10">
        {upperRepeated.map((label, idx) => (
          <div key={`up-${label}-${idx}`} className="flex items-center gap-10 whitespace-nowrap">
            <span className="font-display text-lg font-medium tracking-tight text-[#F4F6FA] sm:text-xl">
              {label}
            </span>
            <span className="text-[#3B82F6]" aria-hidden="true">
              ·
            </span>
          </div>
        ))}
      </div>

      {/* Row 2 — counter-glides right */}
      <div className="marquee-track-reverse mt-4 flex items-center gap-8 pr-8">
        {lowerRepeated.map((label, idx) => (
          <div key={`low-${label}-${idx}`} className="flex items-center gap-8 whitespace-nowrap">
            <span className="font-mono text-xs uppercase tracking-[0.14em] text-[#9AA3B5]">
              {label}
            </span>
            <span className="text-[#60A5FA]/70" aria-hidden="true">
              /
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default AboutKineticBand;
