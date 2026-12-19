export interface SkillRule {
  name: string;
  keywords: string[];
}

export interface JDMatchResult {
  score: number;
  matchedSkills: string[];
  missingSkills: string[];
  recommendation: string;
}

export const CORE_SKILL_RULES: SkillRule[] = [
  { name: "Python", keywords: ["python"] },
  { name: "LangGraph", keywords: ["langgraph", "multi-agent", "agents", "agentic"] },
  { name: "Pinecone", keywords: ["pinecone", "vector", "embedding", "faiss"] },
  { name: "RAG", keywords: ["rag", "retrieval", "retrieval-augmented"] },
  { name: "FastAPI", keywords: ["fastapi", "rest api", "apis"] },
  { name: "AWS", keywords: ["aws", "bedrock", "ec2", "s3", "cloud run"] },
  { name: "React / Next.js", keywords: ["react", "next.js", "nextjs", "frontend", "typescript"] },
  { name: "Supabase / SQL", keywords: ["supabase", "postgres", "postgresql", "sql", "firebase"] },
];

export function scoreJobDescription(jdText: string): JDMatchResult {
  const normalized = jdText.toLowerCase().trim();
  if (!normalized) {
    return {
      score: 0,
      matchedSkills: [],
      missingSkills: CORE_SKILL_RULES.map((r) => r.name),
      recommendation: "Paste a job description to calculate stack alignment.",
    };
  }

  const matchedSkills: string[] = [];
  const missingSkills: string[] = [];

  for (const rule of CORE_SKILL_RULES) {
    if (rule.keywords.some((keyword) => normalized.includes(keyword))) {
      matchedSkills.push(rule.name);
    } else {
      missingSkills.push(rule.name);
    }
  }

  const rawScore = Math.round((matchedSkills.length / CORE_SKILL_RULES.length) * 100);
  const score = matchedSkills.length === 0 ? 0 : rawScore;

  let recommendation: string;
  if (score >= 70) {
    recommendation = `Strong technical alignment across ${matchedSkills.join(", ")}. Flagship projects MediGuard V2 and Urimai AI directly demonstrate this stack in production.`;
  } else if (score >= 38) {
    recommendation = `Solid overlap in ${matchedSkills.join(", ")}. Fast ramp-up proven across multi-agent AI, full-stack TypeScript, and deployed cloud systems.`;
  } else if (score > 0) {
    recommendation = `Partial overlap detected in ${matchedSkills.join(", ")}. Consider reviewing the full case studies to verify adjacent architecture experience.`;
  } else {
    recommendation = "No core stack keywords matched in the pasted description. Try pasting technical requirements or load a template.";
  }

  return { score, matchedSkills, missingSkills, recommendation };
}
