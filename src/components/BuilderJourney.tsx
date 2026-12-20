import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { TRANSITION_EASE } from "@/lib/motion";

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
    location: "MediGuard V2 · Urimai AI · Client Builds",
    detail:
      "Focused on deterministic multi-agent orchestration, bilingual Tamil/English civic AI (64 schemes, 199 rules), client platforms (Meei Financial, Focus Feed, BE BLUSH), and free everyday browser tools.",
  },
];

export function BuilderJourney() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 80%", "end 45%"],
  });

  const spineScaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <div ref={containerRef} className="relative overflow-hidden pl-6 pr-2 sm:pl-10 sm:pr-4">
      {/* Vertical track spine */}
      <div
        aria-hidden="true"
        className="absolute bottom-2 left-2 top-2 w-px bg-white/[0.1] sm:left-3"
      />
      <motion.div
        aria-hidden="true"
        style={{
          scaleY: prefersReducedMotion ? 1 : spineScaleY,
          transformOrigin: "top",
        }}
        className="absolute bottom-2 left-2 top-2 w-px bg-gradient-to-b from-[#60A5FA] via-[#2563EB] to-[#60A5FA] sm:left-3"
      />

      <div className="divide-y divide-white/[0.08] border-y border-white/[0.08]">
        {MILESTONES.map((item, idx) => {
          const fromLeft = idx % 2 === 0;
          return (
            <div
              key={item.year}
              className="group relative transition-colors hover:bg-white/[0.015]"
            >
              {/* Timeline marker tick pinned to stationary row wrapper */}
              <span
                aria-hidden="true"
                className="absolute -left-[19.5px] top-9 h-2 w-2 rounded-full border border-[#3B82F6] bg-[#050608] transition-colors group-hover:bg-[#3B82F6] sm:-left-[31.5px]"
              />

              <motion.div
                initial={
                  prefersReducedMotion
                    ? false
                    : {
                        opacity: 0.92,
                        x: fromLeft ? -20 : 20,
                        y: fromLeft ? -6 : 6,
                      }
                }
                whileInView={{ opacity: 1, x: 0, y: 0 }}
                viewport={{ once: true, amount: "some" }}
                transition={{ duration: 0.45, delay: idx * 0.04, ease: TRANSITION_EASE }}
                className="grid gap-3 py-7 sm:grid-cols-12 sm:gap-8 sm:px-3"
              >
                <div className="sm:col-span-2">
                  <span className="font-mono text-sm font-semibold text-[#60A5FA] tabular-nums">
                    {item.year}
                  </span>
                </div>
                <div className="sm:col-span-4">
                  <h3 className="font-display text-lg font-semibold text-[#F4F6FA] transition-colors group-hover:text-[#93C5FD]">
                    {item.title}
                  </h3>
                  <p className="mt-1 font-mono text-xs text-[#646E82]">{item.location}</p>
                </div>
                <p className="text-sm leading-relaxed text-[#9AA3B5] sm:col-span-6">
                  {item.detail}
                </p>
              </motion.div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default BuilderJourney;
