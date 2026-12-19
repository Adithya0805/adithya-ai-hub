import assert from "node:assert/strict";
import { describe, it } from "node:test";
import {
  compileSystemPrompt,
  estimateTokenCount,
  simulatePromptExecution,
} from "./promptCompiler.ts";
import { scoreJobDescription } from "./jdMatcher.ts";
import {
  countProjectsByGroup,
  filterProjectItems,
  filterProjects,
  filterProjectsByQuery,
  splitByStatus,
} from "./projectFilters.ts";

describe("promptCompiler", () => {
  it("compiles Anthropic XML with optional reasoning, defense, and output sections", () => {
    const full = compileSystemPrompt({
      framework: "anthropic",
      presetId: "clinical",
      includeThinking: true,
      includeDefense: true,
      includeStrictOutput: true,
    });
    assert.match(full, /<thinking>/);
    assert.match(full, /<guardrails_and_safety>/);
    assert.match(full, /<output_format>/);

    const minimal = compileSystemPrompt({
      framework: "anthropic",
      presetId: "clinical",
      includeThinking: false,
      includeDefense: false,
      includeStrictOutput: false,
    });
    assert.doesNotMatch(minimal, /<thinking>/);
    assert.doesNotMatch(minimal, /<guardrails_and_safety>/);
    assert.doesNotMatch(minimal, /<output_format>/);
  });

  it("compiles OpenAI JSON schema, ReAct loop, and Guardrails frameworks", () => {
    const openai = compileSystemPrompt({
      framework: "openai",
      presetId: "crypto",
      includeThinking: true,
      includeDefense: true,
      includeStrictOutput: true,
    });
    assert.match(openai, /confidence_score/);
    assert.match(openai, /CRITICAL/);

    const react = compileSystemPrompt({
      framework: "react",
      presetId: "refactor",
      includeThinking: false,
      includeDefense: true,
      includeStrictOutput: false,
    });
    assert.match(react, /Action Input:/);
    assert.match(react, /DEFENSE:/);

    const guard = compileSystemPrompt({
      framework: "guardrails",
      presetId: "ecommerce",
      includeThinking: false,
      includeDefense: true,
      includeStrictOutput: false,
    });
    assert.match(guard, /SAFE_PROMPT/);
  });

  it("estimates tokens conservatively and returns preset simulations", () => {
    assert.equal(estimateTokenCount("   "), 0);
    assert.equal(estimateTokenCount("12345678"), 2);
    assert.match(simulatePromptExecution("clinical"), /Warfarin/);
    assert.match(simulatePromptExecution("crypto"), /FLAGGED/);
    assert.match(simulatePromptExecution("ecommerce"), /Vellore/);
    assert.match(simulatePromptExecution("refactor"), /AbortController/);
  });
});

describe("jdMatcher", () => {
  it("handles empty and zero-match job descriptions cleanly", () => {
    const empty = scoreJobDescription("   ");
    assert.equal(empty.score, 0);
    assert.equal(empty.matchedSkills.length, 0);

    const noMatch = scoreJobDescription("Seeking an executive chef with pastry experience.");
    assert.equal(noMatch.score, 0);
    assert.equal(noMatch.matchedSkills.length, 0);
  });

  it("scores partial and strong technical matches accurately", () => {
    const partial = scoreJobDescription("Need React and Python experience.");
    assert.equal(partial.score, 25);
    assert.deepEqual(partial.matchedSkills, ["Python", "React / Next.js"]);

    const strong = scoreJobDescription(
      "AI Engineer: Python, LangGraph agents, Pinecone embeddings, RAG, FastAPI, AWS Bedrock, React TypeScript, Supabase SQL."
    );
    assert.equal(strong.score, 100);
    assert.equal(strong.missingSkills.length, 0);
  });
});

describe("projectFilters", () => {
  const sample = [
    { id: "a", filterGroup: "AI Products" as const },
    { id: "b", filterGroup: "Client Platforms" as const },
    { id: "c", filterGroup: "AI Products" as const },
    { id: "d", filterGroup: "Automation" as const },
  ];

  it("returns matching indexes and items per filter group", () => {
    assert.deepEqual(filterProjects(sample, "All"), [0, 1, 2, 3]);
    assert.deepEqual(filterProjects(sample, "AI Products"), [0, 2]);
    assert.deepEqual(
      filterProjectItems(sample, "Client Platforms").map((x) => x.id),
      ["b"]
    );
  });

  it("counts every group accurately", () => {
    assert.deepEqual(countProjectsByGroup(sample), {
      All: 4,
      "AI Products": 2,
      "Client Platforms": 1,
      Automation: 1,
    });
  });

  it("filters projects by query across title, stack, and status", () => {
    const rich = [
      {
        title: "Meei Financial Solution Services",
        tagline: "Corporate finance platform",
        category: "Corporate Advisory",
        stack: ["Next.js", "Vercel"],
        status: "Completed" as const,
      },
      {
        title: "Focus Feed Media",
        tagline: "Cinema production studio",
        category: "Production Studio",
        stack: ["React", "Framer Motion"],
        status: "In Progress" as const,
      },
      {
        title: "BE BLUSH — Salon & Academy",
        tagline: "Bridal artistry platform",
        category: "Salon & Academy",
        stack: ["Next.js", "Tailwind CSS"],
        status: "In Progress" as const,
      },
    ];

    assert.equal(filterProjectsByQuery(rich, "   ").length, 3);
    assert.deepEqual(
      filterProjectsByQuery(rich, "MEEI").map((x) => x.title),
      ["Meei Financial Solution Services"]
    );
    assert.deepEqual(
      filterProjectsByQuery(rich, "framer motion").map((x) => x.title),
      ["Focus Feed Media"]
    );
    assert.equal(filterProjectsByQuery(rich, "in progress").length, 2);
    assert.equal(filterProjectsByQuery(rich, "nonexistent-xyz").length, 0);
  });

  it("splits projects into completed and inProgress lists", () => {
    const mixed = [
      { id: "meei", status: "Completed" as const },
      { id: "focus", status: "In Progress" as const },
      { id: "blush", status: "In Progress" as const },
      { id: "legacy" },
    ];
    const grouped = splitByStatus(mixed);
    assert.deepEqual(
      grouped.completed.map((x) => x.id),
      ["meei", "legacy"]
    );
    assert.deepEqual(
      grouped.inProgress.map((x) => x.id),
      ["focus", "blush"]
    );
  });
});
