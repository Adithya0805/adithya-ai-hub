import React, { useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { AlertCircle, CheckCircle2, ArrowRight } from "lucide-react";
import { TRANSITION_EASE } from "@/lib/motion";

interface SceneData {
  id: number;
  title: string;
  problem: {
    text: string;
    detail: string;
  };
  fix: {
    text: string;
    detail: string;
  };
  result: string;
  builtIn: {
    text: string;
    links?: { name: string; url: string }[];
    isProposed?: boolean;
  };
}

const scenesData: SceneData[] = [
  {
    id: 1,
    title: "Scene 1: Visual Catalog & Product Showcase",
    problem: {
      text: "Product photos live in WhatsApp chats.",
      detail:
        "Customers message 'send me photos', pictures get compressed or buried in chat threads, out-of-stock items get ordered, and the owner spends hours sending the same images repeatedly.",
    },
    fix: {
      text: "A clean online catalog with enhanced images and one shareable link.",
      detail:
        "A fast web catalog with studio-grade image presentation, clear pricing, inventory status, and one-tap WhatsApp checkout link.",
    },
    result: "Customers browse without asking for photos.",
    builtIn: {
      text: "Built before in: ",
      links: [
        { name: "Aranya", url: "https://aranyaorganicdairyfarm.com" },
        { name: "Dino Leathers", url: "https://leather-hub-chi.vercel.app" },
      ],
    },
  },
  {
    id: 2,
    title: "Scene 2: In-Catalog AI Support",
    problem: {
      text: "Customers ask the same price questions all day.",
      detail:
        "The phone rings repeatedly for basic queries: 'What is the price?', 'Do you deliver to my area?', 'Is this in stock?'. Inquiries after work hours go completely unanswered.",
    },
    fix: {
      text: "An AI assistant answering from the shop's own catalog.",
      detail:
        "A 24/7 AI assistant grounded directly in the shop's catalog, product descriptions, shelf life, and delivery guidelines.",
    },
    result: "Fewer repeat calls, answers at night too.",
    builtIn: {
      text: "Built before in: ",
      links: [
        { name: "Ask Farm AI (Aranya)", url: "https://aranyaorganicdairyfarm.com" },
      ],
    },
  },
  {
    id: 3,
    title: "Scene 3: Centralized Operations & Stock Control",
    problem: {
      text: "Orders scattered across calls and messages.",
      detail:
        "Orders arrive haphazardly via phone calls, WhatsApp messages, and scraps of paper. Items get missed, customer addresses get lost, and sold-out items are promised by mistake.",
    },
    fix: {
      text: "One order system with admin panel, order tracking and low-stock alerts.",
      detail:
        "A unified admin dashboard with real-time stock decrements, low-inventory notifications to the owner, and transparent customer tracking links.",
    },
    result: "The owner sees every order in one place.",
    builtIn: {
      text: "Built before in: ",
      links: [
        { name: "Aranya", url: "https://aranyaorganicdairyfarm.com" },
      ],
    },
  },
  {
    id: 4,
    title: "Scene 4: Dynamic Booking Flow",
    problem: {
      text: "Bookings and enquiries get lost.",
      detail:
        "During busy operations, calls are missed. Travelers waiting for manual route math and fuel price calculations give up and book elsewhere.",
    },
    fix: {
      text: "A booking flow with a dashboard and WhatsApp confirmation.",
      detail:
        "An interactive booking flow with dynamic fuel/distance pricing, route selection, driver allowances, and instant automated WhatsApp confirmation.",
    },
    result: "Every request is saved.",
    builtIn: {
      text: "Built before in: ",
      links: [
        { name: "SR Travels", url: "https://sr-travels-tau.vercel.app" },
      ],
    },
  },
  {
    id: 5,
    title: "Scene 5: AI Marketing Assistant",
    problem: {
      text: "Posting regularly takes hours.",
      detail:
        "Small business owners struggle to write daily social media posts, find the right captions, and balance marketing while managing physical inventory and daily operations.",
    },
    fix: {
      text: "AI drafts captions from product photos, the owner approves.",
      detail:
        "An AI workflow that reviews product photography, drafts localized bilingual captions, and queues them up for quick 1-tap owner review and approval.",
    },
    result: "Marketing stays consistent.",
    builtIn: {
      text: "Proposed, not yet delivered for a client",
      isProposed: true,
    },
  },
  {
    id: 6,
    title: "Scene 6: Digital Care & Maintenance",
    problem: {
      text: "Old websites are slow, broken or forgotten.",
      detail:
        "Abandoned plugins, slow page loads, expired SSL certificates, broken contact forms, unbacked databases, and security vulnerabilities pile up over time.",
    },
    fix: {
      text: "Care plan covering updates, backups, speed, security and data cleanup.",
      detail:
        "Ongoing monthly reliability and data care covering regular software updates, weekly backups, sub-second load times, security safeguards, and database maintenance.",
    },
    result: "The site keeps working and the data stays safe.",
    builtIn: {
      text: "Available across all client engagements",
    },
  },
];

export function StoryScenes() {
  const [activeSceneIndex, setActiveSceneIndex] = useState(0);
  // Track toggle mode per scene: "before" or "with-ai"
  const [sceneStates, setSceneStates] = useState<Record<number, "before" | "with-ai">>({
    1: "with-ai",
    2: "with-ai",
    3: "with-ai",
    4: "with-ai",
    5: "with-ai",
    6: "with-ai",
  });

  const shouldReduceMotion = useReducedMotion();
  const currentScene = scenesData[activeSceneIndex];
  const currentState = sceneStates[currentScene.id] || "with-ai";

  const toggleSceneState = (sceneId: number, state: "before" | "with-ai") => {
    setSceneStates((prev) => ({ ...prev, [sceneId]: state }));
  };

  return (
    <section
      id="story-scenes"
      style={{
        backgroundColor: "var(--bg-0)",
        borderBottom: "1px solid var(--border)",
      }}
      className="section-spacing"
    >
      <div className="site-container">
        {/* Sticky Heading & Story Intro */}
        <div style={{ marginBottom: "56px" }}>
          <p
            style={{
              fontSize: "12px",
              color: "var(--accent)",
              letterSpacing: "3px",
              textTransform: "uppercase",
              fontWeight: "600",
              marginBottom: "12px",
            }}
          >
            Real Small Business Friction
          </p>
          <h2
            style={{
              fontFamily: "var(--font-serif)",
              fontSize: "clamp(32px, 5vw, 52px)",
              fontWeight: "400",
              lineHeight: "1.15",
              color: "var(--text-1)",
              marginBottom: "16px",
            }}
          >
            A day in a small business
          </h2>
          <p
            style={{
              fontSize: "17px",
              color: "var(--text-2)",
              maxWidth: "600px",
              lineHeight: "1.6",
            }}
          >
            Six moments where scattered messages, missed calls, and manual paperwork slow down a growing shop — and how thoughtful software and AI fix each one.
          </p>
        </div>

        {/* ── DESKTOP VIEW: Scroll/Tab Driven with Progress Indicator ── */}
        <div className="hidden md:block">
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "320px 1fr",
              gap: "48px",
              alignItems: "start",
            }}
          >
            {/* Left: Progress Indicator & Scene Selector */}
            <div
              style={{
                position: "sticky",
                top: "100px",
                backgroundColor: "var(--bg-1)",
                border: "1px solid var(--border)",
                borderRadius: "12px",
                padding: "20px",
              }}
            >
              <div
                style={{
                  fontSize: "11px",
                  fontWeight: "600",
                  letterSpacing: "1.5px",
                  textTransform: "uppercase",
                  color: "var(--text-3)",
                  marginBottom: "16px",
                }}
              >
                Progress: Scene {activeSceneIndex + 1} of {scenesData.length}
              </div>

              <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                {scenesData.map((s, idx) => {
                  const isActive = idx === activeSceneIndex;
                  return (
                    <button
                      key={s.id}
                      type="button"
                      onClick={() => setActiveSceneIndex(idx)}
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "12px",
                        padding: "10px 12px",
                        borderRadius: "8px",
                        border: "1px solid",
                        borderColor: isActive ? "var(--border-hover)" : "transparent",
                        backgroundColor: isActive ? "var(--bg-2)" : "transparent",
                        cursor: "pointer",
                        textAlign: "left",
                        transition: "all 0.2s ease",
                      }}
                    >
                      <span
                        style={{
                          width: "24px",
                          height: "24px",
                          borderRadius: "50%",
                          backgroundColor: isActive ? "var(--accent)" : "var(--bg-3)",
                          color: isActive ? "#0a0a0a" : "var(--text-2)",
                          fontSize: "11px",
                          fontWeight: "700",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          flexShrink: 0,
                        }}
                      >
                        {s.id}
                      </span>
                      <span
                        style={{
                          fontSize: "13px",
                          fontWeight: isActive ? "600" : "400",
                          color: isActive ? "var(--text-1)" : "var(--text-2)",
                          lineHeight: "1.3",
                        }}
                      >
                        {s.problem.text}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Right: Active Scene Interactive Stage */}
            <div>
              <div
                className="ds-card"
                style={{
                  minHeight: "440px",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                }}
              >
                {/* Scene Header & Mode Toggle Slider */}
                <div>
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      marginBottom: "28px",
                      flexWrap: "wrap",
                      gap: "16px",
                    }}
                  >
                    <div>
                      <span
                        style={{
                          fontFamily: "var(--font-mono)",
                          fontSize: "11px",
                          color: "var(--accent)",
                          textTransform: "uppercase",
                          letterSpacing: "2px",
                        }}
                      >
                        SCENE 0{currentScene.id}
                      </span>
                      <h3
                        style={{
                          fontFamily: "var(--font-serif)",
                          fontSize: "26px",
                          fontWeight: "400",
                          color: "var(--text-1)",
                          marginTop: "4px",
                        }}
                      >
                        {currentScene.problem.text}
                      </h3>
                    </div>

                    {/* Before / With-AI Sliding Toggle */}
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        backgroundColor: "var(--bg-2)",
                        border: "1px solid var(--border)",
                        borderRadius: "30px",
                        padding: "4px",
                        position: "relative",
                      }}
                    >
                      <button
                        type="button"
                        onClick={() => toggleSceneState(currentScene.id, "before")}
                        style={{
                          padding: "6px 14px",
                          fontSize: "12px",
                          fontWeight: "600",
                          borderRadius: "20px",
                          border: "none",
                          cursor: "pointer",
                          backgroundColor: currentState === "before" ? "#282828" : "transparent",
                          color: currentState === "before" ? "#ff6b6b" : "var(--text-2)",
                          transition: "all 0.2s ease",
                          display: "inline-flex",
                          alignItems: "center",
                          gap: "6px",
                        }}
                      >
                        <AlertCircle size={13} />
                        <span>Before</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => toggleSceneState(currentScene.id, "with-ai")}
                        style={{
                          padding: "6px 14px",
                          fontSize: "12px",
                          fontWeight: "600",
                          borderRadius: "20px",
                          border: "none",
                          cursor: "pointer",
                          backgroundColor: currentState === "with-ai" ? "var(--accent)" : "transparent",
                          color: currentState === "with-ai" ? "#0a0a0a" : "var(--text-2)",
                          transition: "all 0.2s ease",
                          display: "inline-flex",
                          alignItems: "center",
                          gap: "6px",
                        }}
                      >
                        <CheckCircle2 size={13} />
                        <span>With AI / Better Web</span>
                      </button>
                    </div>
                  </div>

                  {/* Scene Content Transition Container */}
                  <AnimatePresence mode="wait">
                    {currentState === "before" ? (
                      <motion.div
                        key={`before-${currentScene.id}`}
                        initial={{ opacity: 0, x: -12 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: 12 }}
                        transition={{ duration: 0.35, ease: TRANSITION_EASE }}
                        style={{
                          padding: "24px",
                          borderRadius: "8px",
                          backgroundColor: "rgba(255, 107, 107, 0.05)",
                          border: "1px solid rgba(255, 107, 107, 0.2)",
                          marginBottom: "24px",
                        }}
                      >
                        <div style={{ display: "flex", gap: "10px", alignItems: "center", marginBottom: "8px" }}>
                          <span style={{ fontSize: "11px", fontWeight: "700", color: "#ff6b6b", textTransform: "uppercase" }}>
                            The Problem State
                          </span>
                        </div>
                        <h4 style={{ fontSize: "18px", color: "var(--text-1)", fontWeight: "600", marginBottom: "10px" }}>
                          {currentScene.problem.text}
                        </h4>
                        <p style={{ fontSize: "15px", color: "var(--text-2)", lineHeight: "1.7" }}>
                          {currentScene.problem.detail}
                        </p>
                      </motion.div>
                    ) : (
                      <motion.div
                        key={`with-ai-${currentScene.id}`}
                        initial={{ opacity: 0, x: 12 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -12 }}
                        transition={{ duration: 0.35, ease: TRANSITION_EASE }}
                        style={{
                          padding: "24px",
                          borderRadius: "8px",
                          backgroundColor: "rgba(200, 169, 110, 0.08)",
                          border: "1px solid rgba(200, 169, 110, 0.25)",
                          marginBottom: "24px",
                        }}
                      >
                        <div style={{ display: "flex", gap: "10px", alignItems: "center", marginBottom: "8px" }}>
                          <span style={{ fontSize: "11px", fontWeight: "700", color: "var(--accent)", textTransform: "uppercase" }}>
                            The Solution &amp; Result
                          </span>
                        </div>
                        <h4 style={{ fontSize: "18px", color: "var(--text-1)", fontWeight: "600", marginBottom: "8px" }}>
                          Fix: {currentScene.fix.text}
                        </h4>
                        <p style={{ fontSize: "15px", color: "var(--text-2)", lineHeight: "1.7", marginBottom: "16px" }}>
                          {currentScene.fix.detail}
                        </p>
                        <div
                          style={{
                            padding: "10px 14px",
                            borderRadius: "6px",
                            backgroundColor: "var(--bg-2)",
                            border: "1px solid var(--border)",
                            display: "flex",
                            alignItems: "center",
                            gap: "8px",
                            fontSize: "14px",
                            fontWeight: "500",
                            color: "var(--text-1)",
                          }}
                        >
                          <span style={{ color: "var(--accent)" }}>✓</span>
                          <span><strong>Result:</strong> {currentScene.result}</span>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                {/* Footer Tag: Built Before In ... */}
                <div
                  style={{
                    paddingTop: "20px",
                    borderTop: "1px solid var(--border)",
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    flexWrap: "wrap",
                    gap: "12px",
                  }}
                >
                  <div style={{ fontSize: "13px", color: "var(--text-2)" }}>
                    <span style={{ fontWeight: "600", color: "var(--text-1)" }}>
                      {currentScene.builtIn.text}
                    </span>
                    {currentScene.builtIn.links?.map((link, i) => (
                      <span key={link.name}>
                        <a
                          href={link.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          style={{
                            color: "var(--accent)",
                            textDecoration: "underline",
                            textUnderlineOffset: "3px",
                            marginLeft: "4px",
                          }}
                        >
                          {link.name}
                        </a>
                        {i < currentScene.builtIn.links!.length - 1 && " · "}
                      </span>
                    ))}
                    {currentScene.builtIn.isProposed && (
                      <span
                        style={{
                          display: "inline-block",
                          marginLeft: "6px",
                          padding: "2px 8px",
                          fontSize: "11px",
                          borderRadius: "4px",
                          backgroundColor: "rgba(255, 255, 255, 0.08)",
                          color: "var(--accent)",
                          border: "1px solid rgba(200, 169, 110, 0.3)",
                        }}
                      >
                        Proposed
                      </span>
                    )}
                  </div>

                  <div style={{ display: "flex", gap: "8px" }}>
                    <button
                      type="button"
                      disabled={activeSceneIndex === 0}
                      onClick={() => setActiveSceneIndex((prev) => Math.max(0, prev - 1))}
                      style={{
                        padding: "6px 12px",
                        fontSize: "12px",
                        borderRadius: "6px",
                        backgroundColor: "var(--bg-2)",
                        border: "1px solid var(--border)",
                        color: activeSceneIndex === 0 ? "var(--text-3)" : "var(--text-1)",
                        cursor: activeSceneIndex === 0 ? "not-allowed" : "pointer",
                      }}
                    >
                      ← Previous
                    </button>
                    <button
                      type="button"
                      disabled={activeSceneIndex === scenesData.length - 1}
                      onClick={() => setActiveSceneIndex((prev) => Math.min(scenesData.length - 1, prev + 1))}
                      style={{
                        padding: "6px 12px",
                        fontSize: "12px",
                        borderRadius: "6px",
                        backgroundColor: "var(--bg-2)",
                        border: "1px solid var(--border)",
                        color: activeSceneIndex === scenesData.length - 1 ? "var(--text-3)" : "var(--text-1)",
                        cursor: activeSceneIndex === scenesData.length - 1 ? "not-allowed" : "pointer",
                      }}
                    >
                      Next →
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* ── MOBILE VIEW: Stacked Cards (No Pinning, No Horizontal Scroll) ── */}
        <div className="block md:hidden">
          <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
            {scenesData.map((scene) => {
              const state = sceneStates[scene.id] || "with-ai";
              return (
                <div
                  key={scene.id}
                  className="ds-card"
                  style={{
                    padding: "20px",
                  }}
                >
                  <div style={{ marginBottom: "14px" }}>
                    <span
                      style={{
                        fontFamily: "var(--font-mono)",
                        fontSize: "10.5px",
                        color: "var(--accent)",
                        textTransform: "uppercase",
                        letterSpacing: "1px",
                      }}
                    >
                      SCENE 0{scene.id}
                    </span>
                    <h3
                      style={{
                        fontFamily: "var(--font-serif)",
                        fontSize: "20px",
                        color: "var(--text-1)",
                        marginTop: "4px",
                        marginBottom: "12px",
                      }}
                    >
                      {scene.problem.text}
                    </h3>

                    {/* Mobile Toggle */}
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        backgroundColor: "var(--bg-2)",
                        border: "1px solid var(--border)",
                        borderRadius: "30px",
                        padding: "3px",
                        width: "fit-content",
                        marginBottom: "16px",
                      }}
                    >
                      <button
                        type="button"
                        onClick={() => toggleSceneState(scene.id, "before")}
                        style={{
                          padding: "5px 10px",
                          fontSize: "11px",
                          fontWeight: "600",
                          borderRadius: "16px",
                          border: "none",
                          backgroundColor: state === "before" ? "#282828" : "transparent",
                          color: state === "before" ? "#ff6b6b" : "var(--text-2)",
                          cursor: "pointer",
                        }}
                      >
                        Before
                      </button>
                      <button
                        type="button"
                        onClick={() => toggleSceneState(scene.id, "with-ai")}
                        style={{
                          padding: "5px 10px",
                          fontSize: "11px",
                          fontWeight: "600",
                          borderRadius: "16px",
                          border: "none",
                          backgroundColor: state === "with-ai" ? "var(--accent)" : "transparent",
                          color: state === "with-ai" ? "#0a0a0a" : "var(--text-2)",
                          cursor: "pointer",
                        }}
                      >
                        With AI
                      </button>
                    </div>
                  </div>

                  {state === "before" ? (
                    <div
                      style={{
                        padding: "16px",
                        borderRadius: "8px",
                        backgroundColor: "rgba(255, 107, 107, 0.05)",
                        border: "1px solid rgba(255, 107, 107, 0.2)",
                        marginBottom: "16px",
                      }}
                    >
                      <div style={{ fontSize: "11px", fontWeight: "700", color: "#ff6b6b", marginBottom: "4px" }}>
                        PROBLEM
                      </div>
                      <p style={{ fontSize: "13.5px", color: "var(--text-2)", lineHeight: "1.6" }}>
                        {scene.problem.detail}
                      </p>
                    </div>
                  ) : (
                    <div
                      style={{
                        padding: "16px",
                        borderRadius: "8px",
                        backgroundColor: "rgba(200, 169, 110, 0.08)",
                        border: "1px solid rgba(200, 169, 110, 0.25)",
                        marginBottom: "16px",
                      }}
                    >
                      <div style={{ fontSize: "11px", fontWeight: "700", color: "var(--accent)", marginBottom: "4px" }}>
                        WITH AI / BETTER EXPERIENCE
                      </div>
                      <p style={{ fontSize: "13.5px", color: "var(--text-1)", fontWeight: "500", marginBottom: "6px" }}>
                        Fix: {scene.fix.text}
                      </p>
                      <p style={{ fontSize: "13px", color: "var(--text-2)", lineHeight: "1.5", marginBottom: "10px" }}>
                        {scene.fix.detail}
                      </p>
                      <div style={{ fontSize: "12.5px", color: "var(--text-1)", fontWeight: "600" }}>
                        Result: {scene.result}
                      </div>
                    </div>
                  )}

                  <div
                    style={{
                      paddingTop: "12px",
                      borderTop: "1px solid var(--border)",
                      fontSize: "12px",
                      color: "var(--text-2)",
                    }}
                  >
                    <span>{scene.builtIn.text}</span>
                    {scene.builtIn.links?.map((link, idx) => (
                      <span key={link.name}>
                        <a
                          href={link.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          style={{ color: "var(--accent)", textDecoration: "underline" }}
                        >
                          {link.name}
                        </a>
                        {idx < scene.builtIn.links!.length - 1 && " · "}
                      </span>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
