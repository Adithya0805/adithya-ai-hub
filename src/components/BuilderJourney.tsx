const MILESTONES = [
  {
    year: "2021",
    title: "B.Tech in AI & Data Science",
    location: "Coimbatore, India",
    detail:
      "Started B.Tech at Dhanalakshmi Srinivasan College of Engineering. Built strong foundations in Python, data structures, and applied mathematics outside class hours.",
  },
  {
    year: "2023",
    title: "First Deployed Deep Learning System",
    location: "AWS EC2 · TensorFlow",
    detail:
      "Shipped Health Sense Nexus — an LSTM time-series anomaly detection API serving continuous telemetry predictions over Flask on AWS EC2 at ~94% accuracy.",
  },
  {
    year: "2024",
    title: "AWS Cloud & Multi-Agent Transition",
    location: "AWS re/Start · LangGraph",
    detail:
      "Completed AWS re/Start training and earned cloud certification. Moved into generative AI engineering, building MediGuard V1 with RAG pipelines over Pinecone.",
  },
  {
    year: "2025",
    title: "Graduation & Production Client Launches",
    location: "8.5 CGPA · D2C Platforms",
    detail:
      "Graduated in AI & Data Science and shipped live web platforms for Aranya Organic Dairy Farm, Dino Leathers, SR Travels, and SkillSpeak AI.",
  },
  {
    year: "2026",
    title: "Obsidian Studio & Applied AI Systems",
    location: "MediGuard V2 · Urimai AI · TownRise",
    detail:
      "Focused on deterministic multi-agent orchestration, bilingual Tamil/English civic AI (64 schemes, 199 rules), and interactive developer tools.",
  },
];

export function BuilderJourney() {
  return (
    <div className="divide-y divide-white/[0.08] border-y border-white/[0.08]">
      {MILESTONES.map((item) => (
        <div
          key={item.year}
          className="grid gap-4 py-7 sm:grid-cols-12 sm:gap-8"
        >
          <div className="sm:col-span-2">
            <span className="font-mono text-sm font-semibold text-[#60A5FA] tabular-nums">
              {item.year}
            </span>
          </div>
          <div className="sm:col-span-4">
            <h3 className="font-display text-lg font-semibold text-[#F4F6FA]">
              {item.title}
            </h3>
            <p className="mt-1 font-mono text-xs text-[#646E82]">{item.location}</p>
          </div>
          <p className="text-sm leading-relaxed text-[#9AA3B5] sm:col-span-6">
            {item.detail}
          </p>
        </div>
      ))}
    </div>
  );
}

export default BuilderJourney;
