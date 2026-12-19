const MARQUEE_ITEMS = [
  "Applied AI Systems",
  "Multi-Agent Architectures",
  "Interactive Product Engineering",
  "Creative Technology",
  "LLM Guardrails & Evaluation",
  "Production Web Platforms",
];

export function MarqueeRibbon() {
  const repeated = [...MARQUEE_ITEMS, ...MARQUEE_ITEMS];

  return (
    <div
      className="overflow-hidden border-y border-white/[0.08] bg-[#0B0D12]/60 py-4"
      aria-label="Core engineering disciplines"
    >
      <div className="marquee-track flex items-center gap-10 pr-10">
        {repeated.map((label, idx) => (
          <div key={`${label}-${idx}`} className="flex items-center gap-10 whitespace-nowrap">
            <span className="font-mono text-xs uppercase tracking-[0.14em] text-[#9AA3B5]">
              {label}
            </span>
            <span className="text-[#3B82F6]" aria-hidden="true">
              ·
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default MarqueeRibbon;
