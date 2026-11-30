import React, { useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import { Layout } from "@/components/Layout";
import { AranyaLaptopMockup, SRTravelsPhoneMockup, DinoPhoneMockup } from "@/components/DeviceMockups";
import { NeuralCanvas } from "@/components/NeuralCanvas";
import { InteractiveNeuralMotion } from "@/components/InteractiveNeuralMotion";
import { AIProblemAnalyzer } from "@/components/AIProblemAnalyzer";
import { Tilt3DCard } from "@/components/Tilt3DCard";
import { PrimaryButton, SecondaryButton } from "@/components/ui/DesignSystemButtons";
import { TRANSITION_EASE } from "@/lib/motion";
import {
  ExternalLink,
  MessageCircle,
  Mail,
  Cpu,
  Database,
  Languages,
  Workflow,
  ArrowUpRight,
  Sparkles,
} from "lucide-react";

export default function Index() {
  const shouldReduceMotion = useReducedMotion();
  const [heroStageMode, setHeroStageMode] = useState<"mesh" | "devices">("mesh");

  const aiPillars = [
    {
      icon: Cpu,
      tag: "MULTI-AGENT ORCHESTRATION",
      title: "LangGraph State & Tool Agents",
      desc: "Supervisor-coordinated multi-agent pipelines handling intake, red-flag triage, and cross-verification with deterministic state routing.",
      proof: "MediGuard V2 · 5-agent clinical CDSS (<8s)",
      stack: ["LangGraph", "FastAPI", "AWS Bedrock"],
    },
    {
      icon: Database,
      tag: "GROUNDED RAG & RETRIEVAL",
      title: "Zero-Hallucination Knowledge Search",
      desc: "Hybrid vector + metadata retrieval grounded strictly on verified product catalogs, medical corpora, and codified eligibility rules.",
      proof: "Ask Farm AI · MediGuard (50k+ papers)",
      stack: ["Pinecone", "FAISS", "Gemini RAG"],
    },
    {
      icon: Languages,
      tag: "TAMIL & VOICE AI",
      title: "Bilingual Conversational Pipelines",
      desc: "Whisper speech-to-text and Tamil/English glossary-aligned NLP making complex services accessible in plain spoken Tamil.",
      proof: "Urimai AI · 64 TN schemes · 199 rules",
      stack: ["Whisper", "Tamil NLP", "gTTS"],
    },
    {
      icon: Workflow,
      tag: "APPLIED AUTOMATION & SPATIAL AI",
      title: "Operational Engines & Workflows",
      desc: "Geospatial corridor scoring, dynamic fuel/fare math, LSTM vitals anomaly detection, and automated outreach pipelines.",
      proof: "TownRise AI · SR Travels · Health Sense Nexus",
      stack: ["OpenStreetMap", "Python", "Supabase"],
    },
  ];

  const processSteps = [
    {
      num: "01",
      title: "Understand",
      desc: "Audit your product catalog, booking workflow, and customer bottlenecks across WhatsApp, calls, or legacy sites.",
      detail: "Clear scope, requirements, and customer journey.",
    },
    {
      num: "02",
      title: "Build",
      desc: "Focused sprint building a custom mobile-first web platform with clean UI, database backend, and practical AI.",
      detail: "Catalog, WhatsApp checkout, and optional AI assistant.",
    },
    {
      num: "03",
      title: "Launch",
      desc: "Edge CDN deployment, custom domain setup, SEO configuration, and simple owner handoff.",
      detail: "Sub-second load times and zero dropped inquiries.",
    },
    {
      num: "04",
      title: "Care",
      desc: "Ongoing reliability, updates, backups, and data management so your site stays fast and accurate.",
      detail: "Security monitoring, price refreshes, and support.",
    },
  ];

  return (
    <Layout>
      <Helmet>
        <title>Adithya Kuppusamy — Freelance Web &amp; AI Developer</title>
        <meta
          name="description"
          content="Websites and AI that make small businesses easier to run. Custom platforms, smart automations, and practical AI tools by Adithya Kuppusamy."
        />
        <meta property="og:title" content="Adithya Kuppusamy — Freelance Web &amp; AI Developer" />
        <meta
          property="og:description"
          content="Websites and AI that make small businesses easier to run. Custom platforms, smart automations, and practical AI tools by Adithya Kuppusamy."
        />
        <meta name="twitter:title" content="Adithya Kuppusamy — Freelance Web &amp; AI Developer" />
        <meta
          name="twitter:description"
          content="Websites and AI that make small businesses easier to run. Custom platforms, smart automations, and practical AI tools by Adithya Kuppusamy."
        />
      </Helmet>

      {/* ── 1. HERO SECTION WITH 3D NEURAL LAYER ───────────────────── */}
      <section
        style={{
          position: "relative",
          minHeight: "88vh",
          display: "flex",
          alignItems: "center",
          borderBottom: "1px solid var(--border)",
          backgroundColor: "var(--bg-0)",
          overflow: "hidden",
          paddingTop: "48px",
          paddingBottom: "72px",
        }}
      >
        {/* Subtle 3D-like Synaptic Canvas Background Layer */}
        <div
          aria-hidden="true"
          style={{
            position: "absolute",
            inset: 0,
            opacity: 0.45,
            pointerEvents: "none",
            zIndex: 0,
          }}
        >
          <NeuralCanvas />
        </div>

        {/* Radial Depth Glow */}
        <div
          aria-hidden="true"
          style={{
            position: "absolute",
            top: "-15%",
            right: "-5%",
            width: "520px",
            height: "520px",
            borderRadius: "50%",
            background: "radial-gradient(circle, rgba(200, 169, 110, 0.12) 0%, transparent 70%)",
            filter: "blur(60px)",
            pointerEvents: "none",
            zIndex: 0,
          }}
        />

        <div className="site-container" style={{ position: "relative", zIndex: 2 }}>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1.05fr 0.95fr",
              gap: "48px",
              alignItems: "center",
            }}
            className="hero-split-grid"
          >
            {/* Left: Typography & Primary Action CTAs */}
            <div>
              {/* Status pill */}
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, ease: TRANSITION_EASE }}
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "8px",
                  padding: "6px 14px",
                  borderRadius: "20px",
                  backgroundColor: "var(--bg-1)",
                  border: "1px solid var(--border)",
                  fontSize: "12px",
                  color: "var(--accent)",
                  marginBottom: "24px",
                }}
              >
                <span
                  style={{
                    width: "7px",
                    height: "7px",
                    borderRadius: "50%",
                    backgroundColor: "#4ade80",
                    boxShadow: "0 0 8px #4ade80",
                  }}
                />
                <span>Available for freelance client projects</span>
              </motion.div>

              {/* Exact Required Headline */}
              <motion.h1
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, ease: TRANSITION_EASE }}
                style={{
                  fontFamily: "var(--font-serif)",
                  fontSize: "clamp(36px, 5.5vw, 64px)",
                  fontWeight: "400",
                  lineHeight: "1.1",
                  letterSpacing: "-1.5px",
                  color: "var(--text-1)",
                  marginBottom: "20px",
                }}
              >
                Websites and AI that make small businesses easier to run.
              </motion.h1>

              {/* Supporting Line */}
              <motion.p
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1, ease: TRANSITION_EASE }}
                style={{
                  fontSize: "18px",
                  color: "var(--text-2)",
                  lineHeight: "1.6",
                  marginBottom: "36px",
                  maxWidth: "540px",
                }}
              >
                I partner with local brands and teams to replace manual WhatsApp orders, missed phone calls, and outdated websites with fast platforms and practical AI assistants.
              </motion.p>

              {/* Buttons: See my work and WhatsApp me */}
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2, ease: TRANSITION_EASE }}
                style={{ display: "flex", flexWrap: "wrap", gap: "14px", alignItems: "center" }}
              >
                <PrimaryButton to="/work">See my work</PrimaryButton>
                <SecondaryButton
                  href="https://wa.me/918825714576?text=Hi%20Adithya%2C%20I%20have%20a%20small%20business%20project%20and%20would%20like%20to%20discuss."
                  target="_blank"
                >
                  <MessageCircle size={16} />
                  <span>WhatsApp me</span>
                </SecondaryButton>
              </motion.div>

              {/* Real count-up metrics */}
              <div
                style={{
                  display: "flex",
                  gap: "32px",
                  marginTop: "48px",
                  paddingTop: "28px",
                  borderTop: "1px solid var(--border)",
                }}
              >
                <div>
                  <div style={{ fontFamily: "var(--font-serif)", fontSize: "28px", color: "var(--text-1)", fontWeight: "400" }}>
                    3
                  </div>
                  <div style={{ fontSize: "12px", color: "var(--text-3)", textTransform: "uppercase", letterSpacing: "1px" }}>
                    live client sites
                  </div>
                </div>
                <div>
                  <div style={{ fontFamily: "var(--font-serif)", fontSize: "28px", color: "var(--text-1)", fontWeight: "400" }}>
                    6+
                  </div>
                  <div style={{ fontSize: "12px", color: "var(--text-3)", textTransform: "uppercase", letterSpacing: "1px" }}>
                    AI systems built
                  </div>
                </div>
                <div>
                  <div style={{ fontFamily: "var(--font-serif)", fontSize: "28px", color: "var(--text-1)", fontWeight: "400" }}>
                    100%
                  </div>
                  <div style={{ fontSize: "12px", color: "var(--text-3)", textTransform: "uppercase", letterSpacing: "1px" }}>
                    production deployed
                  </div>
                </div>
              </div>
            </div>

            {/* Right: Interactive 3D Neural Sphere & Live Client Preview Stage */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, ease: TRANSITION_EASE }}
              style={{
                perspective: "1200px",
                minWidth: 0,
              }}
            >
              <div
                style={{
                  borderRadius: "18px",
                  backgroundColor: "rgba(17, 17, 20, 0.88)",
                  backdropFilter: "blur(18px)",
                  WebkitBackdropFilter: "blur(18px)",
                  border: "1px solid var(--border)",
                  boxShadow: "0 24px 60px rgba(0, 0, 0, 0.55), 0 0 40px rgba(200, 169, 110, 0.06)",
                  overflow: "hidden",
                }}
              >
                {/* Stage Header with Mode Switcher */}
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    flexWrap: "wrap",
                    gap: "10px",
                    padding: "12px 16px",
                    borderBottom: "1px solid var(--border)",
                    backgroundColor: "rgba(255, 255, 255, 0.02)",
                  }}
                >
                  <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                    <span
                      style={{
                        width: "8px",
                        height: "8px",
                        borderRadius: "50%",
                        backgroundColor: "#4ade80",
                        boxShadow: "0 0 8px #4ade80",
                      }}
                    />
                    <span
                      style={{
                        fontFamily: "var(--font-mono)",
                        fontSize: "11px",
                        color: "var(--text-1)",
                        letterSpacing: "0.8px",
                        textTransform: "uppercase",
                        fontWeight: "600",
                      }}
                    >
                      {heroStageMode === "mesh" ? "3D AI & Client Mesh" : "Live Client Interfaces"}
                    </span>
                  </div>

                  <div
                    role="tablist"
                    aria-label="Hero stage view"
                    style={{
                      display: "inline-flex",
                      padding: "3px",
                      borderRadius: "8px",
                      backgroundColor: "var(--bg-0)",
                      border: "1px solid var(--border)",
                      gap: "2px",
                    }}
                  >
                    <button
                      type="button"
                      role="tab"
                      aria-selected={heroStageMode === "mesh"}
                      onClick={() => setHeroStageMode("mesh")}
                      style={{
                        padding: "5px 10px",
                        borderRadius: "6px",
                        border: "none",
                        cursor: "pointer",
                        fontFamily: "var(--font-mono)",
                        fontSize: "11px",
                        fontWeight: "600",
                        backgroundColor: heroStageMode === "mesh" ? "var(--accent)" : "transparent",
                        color: heroStageMode === "mesh" ? "#0a0a0a" : "var(--text-2)",
                        transition: "all 0.2s ease",
                      }}
                    >
                      3D Neural Mesh
                    </button>
                    <button
                      type="button"
                      role="tab"
                      aria-selected={heroStageMode === "devices"}
                      onClick={() => setHeroStageMode("devices")}
                      style={{
                        padding: "5px 10px",
                        borderRadius: "6px",
                        border: "none",
                        cursor: "pointer",
                        fontFamily: "var(--font-mono)",
                        fontSize: "11px",
                        fontWeight: "600",
                        backgroundColor: heroStageMode === "devices" ? "var(--accent)" : "transparent",
                        color: heroStageMode === "devices" ? "#0a0a0a" : "var(--text-2)",
                        transition: "all 0.2s ease",
                      }}
                    >
                      Client Previews
                    </button>
                  </div>
                </div>

                {/* Stage Body with 3D Animated Switch */}
                <AnimatePresence mode="wait">
                  {heroStageMode === "mesh" ? (
                    <motion.div
                      key="mesh-stage"
                      initial={{ opacity: 0, rotateY: -8, scale: 0.98 }}
                      animate={{ opacity: 1, rotateY: 0, scale: 1 }}
                      exit={{ opacity: 0, rotateY: 8, scale: 0.98 }}
                      transition={{ duration: 0.32, ease: TRANSITION_EASE }}
                      style={{ padding: "8px 12px 12px", transformStyle: "preserve-3d" }}
                    >
                      <InteractiveNeuralMotion />
                      <div
                        style={{
                          marginTop: "8px",
                          padding: "10px 14px",
                          borderRadius: "10px",
                          backgroundColor: "var(--bg-0)",
                          border: "1px solid var(--border)",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "space-between",
                          gap: "12px",
                          flexWrap: "wrap",
                        }}
                      >
                        <span style={{ fontSize: "12px", color: "var(--text-2)" }}>
                          <strong style={{ color: "var(--accent)" }}>Active Systems:</strong> Ask Farm AI · MediGuard V2 · Urimai AI · TownRise
                        </span>
                        <Link
                          to="/work"
                          style={{
                            fontFamily: "var(--font-mono)",
                            fontSize: "11px",
                            color: "var(--accent)",
                            textDecoration: "none",
                            fontWeight: "600",
                          }}
                        >
                          Inspect all →
                        </Link>
                      </div>
                    </motion.div>
                  ) : (
                    <motion.div
                      key="devices-stage"
                      initial={{ opacity: 0, rotateY: 8, scale: 0.98 }}
                      animate={{ opacity: 1, rotateY: 0, scale: 1 }}
                      exit={{ opacity: 0, rotateY: -8, scale: 0.98 }}
                      transition={{ duration: 0.32, ease: TRANSITION_EASE }}
                      style={{
                        position: "relative",
                        display: "flex",
                        justifyContent: "center",
                        alignItems: "center",
                        minHeight: "420px",
                        padding: "28px 20px 36px",
                        transformStyle: "preserve-3d",
                      }}
                    >
                      <div style={{ position: "relative", zIndex: 2, width: "100%", maxWidth: "430px" }}>
                        <AranyaLaptopMockup />
                      </div>
                      <motion.div
                        animate={shouldReduceMotion ? {} : { y: [-6, 6, -6] }}
                        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                        style={{ position: "absolute", bottom: "12px", right: "10px", zIndex: 3 }}
                        className="hidden sm:block"
                      >
                        <SRTravelsPhoneMockup />
                      </motion.div>
                      <motion.div
                        animate={shouldReduceMotion ? {} : { y: [6, -6, 6] }}
                        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                        style={{ position: "absolute", bottom: "16px", left: "10px", zIndex: 1 }}
                        className="hidden lg:block"
                      >
                        <DinoPhoneMockup />
                      </motion.div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── 2. LIVE CLIENT PLATFORMS & AI SYSTEMS ──────────────────── */}
      <section
        style={{
          backgroundColor: "var(--bg-0)",
          borderBottom: "1px solid var(--border)",
        }}
        className="section-spacing"
      >
        <div className="site-container">
          <div style={{ marginBottom: "48px" }}>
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
              Selected Work
            </p>
            <h2
              style={{
                fontFamily: "var(--font-serif)",
                fontSize: "clamp(32px, 5vw, 48px)",
                fontWeight: "400",
                color: "var(--text-1)",
                marginBottom: "16px",
              }}
            >
              Live client platforms
            </h2>
            <p style={{ fontSize: "16px", color: "var(--text-2)", maxWidth: "600px" }}>
              Production websites, commerce flows, and AI assistants running for real businesses in Tamil Nadu.
            </p>
          </div>

          {/* Three Large Cards for Live Client Projects */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(310px, 1fr))",
              gap: "24px",
              marginBottom: "48px",
            }}
          >
            {/* Aranya Card */}
            <Tilt3DCard>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "16px" }}>
                <span
                  style={{
                    fontSize: "11px",
                    fontFamily: "var(--font-mono)",
                    color: "var(--accent)",
                    border: "1px solid var(--border)",
                    padding: "3px 8px",
                    borderRadius: "4px",
                  }}
                >
                  Live Client · Shoolagiri
                </span>
                <a
                  href="https://aranyaorganicdairyfarm.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ color: "var(--text-2)" }}
                >
                  <ExternalLink size={16} />
                </a>
              </div>
              <h3 style={{ fontFamily: "var(--font-serif)", fontSize: "24px", fontWeight: "400", marginBottom: "10px", color: "var(--text-1)" }}>
                Aranya Organic Dairy Farm
              </h3>
              <p style={{ fontSize: "14px", color: "var(--accent)", fontWeight: "500", marginBottom: "12px" }}>
                Outcome: Complete digital storefront with Ask Farm AI assistant, zero manual photo sharing, and direct WhatsApp commerce.
              </p>
              <p style={{ fontSize: "13px", color: "var(--text-2)", lineHeight: "1.6", marginBottom: "20px" }}>
                A 9-year-old Vedic A2 dairy farm with 32 catalog items, automated stock decrements, low-stock alerts, and bilingual AI customer inquiry handling.
              </p>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", paddingTop: "16px", borderTop: "1px solid var(--border)", marginTop: "auto" }}>
                <span style={{ fontSize: "12px", color: "var(--text-3)" }}>Next.js · Supabase · RAG AI</span>
                <a
                  href="https://aranyaorganicdairyfarm.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ fontSize: "13px", color: "var(--accent)", textDecoration: "none", fontWeight: "600" }}
                >
                  aranyaorganicdairyfarm.com →
                </a>
              </div>
            </Tilt3DCard>

            {/* SR Travels Card */}
            <Tilt3DCard>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "16px" }}>
                <span
                  style={{
                    fontSize: "11px",
                    fontFamily: "var(--font-mono)",
                    color: "var(--accent)",
                    border: "1px solid var(--border)",
                    padding: "3px 8px",
                    borderRadius: "4px",
                  }}
                >
                  Live Client · Tamil Nadu
                </span>
                <a
                  href="https://sr-travels-tau.vercel.app"
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ color: "var(--text-2)" }}
                >
                  <ExternalLink size={16} />
                </a>
              </div>
              <h3 style={{ fontFamily: "var(--font-serif)", fontSize: "24px", fontWeight: "400", marginBottom: "10px", color: "var(--text-1)" }}>
                SR Travels
              </h3>
              <p style={{ fontSize: "14px", color: "var(--accent)", fontWeight: "500", marginBottom: "12px" }}>
                Outcome: Transparent map-based fare estimation and instant booking capture so zero inquiries are lost.
              </p>
              <p style={{ fontSize: "13px", color: "var(--text-2)", lineHeight: "1.6", marginBottom: "20px" }}>
                Intercity car rental booking system with live fuel calculation (Sedan ₹14/km, SUV ₹20/km), automated driver bata math, and mobile admin panel.
              </p>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", paddingTop: "16px", borderTop: "1px solid var(--border)", marginTop: "auto" }}>
                <span style={{ fontSize: "12px", color: "var(--text-3)" }}>Next.js · Supabase · Fare Engine</span>
                <a
                  href="https://sr-travels-tau.vercel.app"
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ fontSize: "13px", color: "var(--accent)", textDecoration: "none", fontWeight: "600" }}
                >
                  sr-travels-tau.vercel.app →
                </a>
              </div>
            </Tilt3DCard>

            {/* Dino Leathers Card */}
            <Tilt3DCard>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "16px" }}>
                <span
                  style={{
                    fontSize: "11px",
                    fontFamily: "var(--font-mono)",
                    color: "var(--accent)",
                    border: "1px solid var(--border)",
                    padding: "3px 8px",
                    borderRadius: "4px",
                  }}
                >
                  Live Client · Ambur
                </span>
                <a
                  href="https://leather-hub-chi.vercel.app"
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ color: "var(--text-2)" }}
                >
                  <ExternalLink size={16} />
                </a>
              </div>
              <h3 style={{ fontFamily: "var(--font-serif)", fontSize: "24px", fontWeight: "400", marginBottom: "10px", color: "var(--text-1)" }}>
                Dino Leathers
              </h3>
              <p style={{ fontSize: "14px", color: "var(--accent)", fontWeight: "500", marginBottom: "12px" }}>
                Outcome: Elevated artisanal leather brand with a 1-tap shareable catalog and 1-click WhatsApp checkout.
              </p>
              <p style={{ fontSize: "13px", color: "var(--text-2)", lineHeight: "1.6", marginBottom: "20px" }}>
                Mobile-first PWA e-commerce for Ambur artisanal leather goods. Features monogram embossing customization and direct workshop-to-consumer order flow.
              </p>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", paddingTop: "16px", borderTop: "1px solid var(--border)", marginTop: "auto" }}>
                <span style={{ fontSize: "12px", color: "var(--text-3)" }}>Next.js 14 · PWA · WhatsApp API</span>
                <a
                  href="https://leather-hub-chi.vercel.app"
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ fontSize: "13px", color: "var(--accent)", textDecoration: "none", fontWeight: "600" }}
                >
                  leather-hub-chi.vercel.app →
                </a>
              </div>
            </Tilt3DCard>
          </div>

          {/* AI Systems: MediGuard, Urimai AI, TownRise AI */}
          <div style={{ paddingTop: "24px" }}>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "12px", marginBottom: "20px", flexWrap: "wrap" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "10px", flex: 1 }}>
                <span
                  style={{
                    fontSize: "11px",
                    color: "var(--accent)",
                    fontFamily: "var(--font-mono)",
                    textTransform: "uppercase",
                    letterSpacing: "1.5px",
                  }}
                >
                  Production AI Systems
                </span>
                <span style={{ height: "1px", flex: 1, backgroundColor: "var(--border)" }} />
              </div>
              <Link
                to="/work"
                style={{
                  fontSize: "12.5px",
                  color: "var(--accent)",
                  textDecoration: "none",
                  fontWeight: "600",
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "4px",
                }}
              >
                <span>All AI systems &amp; case details</span>
                <ArrowUpRight size={14} />
              </Link>
            </div>

            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
                gap: "18px",
              }}
            >
              {/* MediGuard Card */}
              <Tilt3DCard style={{ padding: "22px" }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "8px" }}>
                  <h4 style={{ fontSize: "17px", fontWeight: "600", color: "var(--text-1)" }}>MediGuard V2</h4>
                  <span style={{ fontSize: "11px", fontFamily: "var(--font-mono)", color: "var(--accent)" }}>LangGraph · 5 Agents</span>
                </div>
                <p style={{ fontSize: "13.5px", color: "var(--text-2)", lineHeight: "1.55", marginBottom: "14px" }}>
                  Multi-agent clinical decision support via LangGraph. Coordinates triage, RAG diagnosis over 50k+ medical papers, and drug-allergy safety checks in &lt;8s.
                </p>
                <a
                  href="https://mediguard-v2.vercel.app"
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ fontSize: "12.5px", color: "var(--accent)", textDecoration: "none", fontWeight: "600", marginTop: "auto" }}
                >
                  View live deployment →
                </a>
              </Tilt3DCard>

              {/* Urimai AI Card */}
              <Tilt3DCard style={{ padding: "22px" }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "8px" }}>
                  <h4 style={{ fontSize: "17px", fontWeight: "600", color: "var(--text-1)" }}>Urimai AI</h4>
                  <span style={{ fontSize: "11px", fontFamily: "var(--font-mono)", color: "var(--accent)" }}>Tamil NLP · 64 Schemes</span>
                </div>
                <p style={{ fontSize: "13.5px", color: "var(--text-2)", lineHeight: "1.55", marginBottom: "14px" }}>
                  Tamil-first AI assistant for government scheme discovery. Evaluates 199 codified eligibility rules via conversational Tamil voice and text intake.
                </p>
                <a
                  href="https://urimai-ai.vercel.app"
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ fontSize: "12.5px", color: "var(--accent)", textDecoration: "none", fontWeight: "600", marginTop: "auto" }}
                >
                  View live deployment →
                </a>
              </Tilt3DCard>

              {/* TownRise AI Card */}
              <Tilt3DCard style={{ padding: "22px" }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "8px" }}>
                  <h4 style={{ fontSize: "17px", fontWeight: "600", color: "var(--text-1)" }}>TownRise Intelligence</h4>
                  <span style={{ fontSize: "11px", fontFamily: "var(--font-mono)", color: "var(--accent)" }}>Geospatial AI · 50+ Towns</span>
                </div>
                <p style={{ fontSize: "13.5px", color: "var(--text-2)", lineHeight: "1.55", marginBottom: "14px" }}>
                  Geospatial &amp; commercial growth intelligence engine analyzing 50+ tier-2/3 Tamil Nadu corridors using OpenStreetMap vectors and Gemini reasoning.
                </p>
                <a
                  href="https://townrise-app-for-real-estates.vercel.app/"
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ fontSize: "12.5px", color: "var(--accent)", textDecoration: "none", fontWeight: "600", marginTop: "auto" }}
                >
                  View live deployment →
                </a>
              </Tilt3DCard>
            </div>
          </div>
        </div>
      </section>

      {/* ── 3. APPLIED AI ARCHITECTURE PILLARS ─────────────────────── */}
      <section
        style={{
          backgroundColor: "var(--bg-0)",
          borderBottom: "1px solid var(--border)",
        }}
        className="section-spacing"
      >
        <div className="site-container">
          <div style={{ marginBottom: "44px", maxWidth: "680px" }}>
            <div
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "8px",
                padding: "5px 14px",
                borderRadius: "100px",
                backgroundColor: "var(--bg-1)",
                border: "1px solid var(--border)",
                marginBottom: "16px",
              }}
            >
              <Sparkles size={13} color="#c8a96e" />
              <span
                style={{
                  fontSize: "11px",
                  fontWeight: "700",
                  letterSpacing: "2px",
                  textTransform: "uppercase",
                  color: "var(--accent)",
                  fontFamily: "var(--font-mono)",
                }}
              >
                Applied AI Engineering
              </span>
            </div>
            <h2
              style={{
                fontFamily: "var(--font-serif)",
                fontSize: "clamp(32px, 5vw, 48px)",
                fontWeight: "400",
                color: "var(--text-1)",
                marginBottom: "14px",
              }}
            >
              AI architecture built for production reliability
            </h2>
            <p style={{ fontSize: "16px", color: "var(--text-2)", lineHeight: "1.65" }}>
              Every AI capability below is grounded in live shipped systems — combining stateful multi-agent graphs, verified RAG retrieval, and Tamil voice pipelines.
            </p>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
              gap: "20px",
            }}
          >
            {aiPillars.map((pillar, idx) => {
              const Icon = pillar.icon;
              return (
                <motion.div
                  key={pillar.tag}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{ duration: 0.45, delay: idx * 0.08, ease: TRANSITION_EASE }}
                >
                  <Tilt3DCard style={{ padding: "24px" }}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "16px" }}>
                      <span
                        style={{
                          fontFamily: "var(--font-mono)",
                          fontSize: "10px",
                          fontWeight: "700",
                          letterSpacing: "1px",
                          color: "var(--accent)",
                        }}
                      >
                        {pillar.tag}
                      </span>
                      <div
                        style={{
                          width: "34px",
                          height: "34px",
                          borderRadius: "8px",
                          backgroundColor: "var(--accent-dim)",
                          border: "1px solid rgba(200, 169, 110, 0.25)",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          color: "var(--accent)",
                        }}
                      >
                        <Icon size={16} />
                      </div>
                    </div>

                    <h3
                      style={{
                        fontFamily: "var(--font-serif)",
                        fontSize: "22px",
                        fontWeight: "400",
                        color: "var(--text-1)",
                        marginBottom: "10px",
                      }}
                    >
                      {pillar.title}
                    </h3>

                    <p style={{ fontSize: "13.5px", color: "var(--text-2)", lineHeight: "1.6", marginBottom: "16px" }}>
                      {pillar.desc}
                    </p>

                    <div style={{ marginTop: "auto", paddingTop: "14px", borderTop: "1px solid var(--border)" }}>
                      <p
                        style={{
                          fontFamily: "var(--font-mono)",
                          fontSize: "11px",
                          color: "#6ee7b7",
                          marginBottom: "10px",
                        }}
                      >
                        ✓ {pillar.proof}
                      </p>
                      <div style={{ display: "flex", flexWrap: "wrap", gap: "6px" }}>
                        {pillar.stack.map((tech) => (
                          <span
                            key={tech}
                            style={{
                              fontFamily: "var(--font-mono)",
                              fontSize: "10.5px",
                              color: "var(--text-2)",
                              backgroundColor: "var(--bg-2)",
                              border: "1px solid var(--border)",
                              padding: "2px 8px",
                              borderRadius: "4px",
                            }}
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  </Tilt3DCard>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── 4. STITCH-INSPIRED AI SOLUTION ARCHITECTURE ANALYZER ───── */}
      <AIProblemAnalyzer />

      {/* ── 3. HOW I WORK ───────────────────────────────────────────── */}
      <section
        style={{
          backgroundColor: "var(--bg-0)",
          borderBottom: "1px solid var(--border)",
        }}
        className="section-spacing"
      >
        <div className="site-container">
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
              Process
            </p>
            <h2
              style={{
                fontFamily: "var(--font-serif)",
                fontSize: "clamp(32px, 5vw, 48px)",
                fontWeight: "400",
                color: "var(--text-1)",
                marginBottom: "16px",
              }}
            >
              How I work
            </h2>
            <p style={{ fontSize: "17px", color: "var(--text-2)", maxWidth: "600px" }}>
              A clear, four-step approach from auditing your workflow to production launch and ongoing care.
            </p>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(230px, 1fr))",
              gap: "24px",
              position: "relative",
            }}
          >
            {processSteps.map((step, idx) => (
              <motion.div
                key={step.num}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1, ease: TRANSITION_EASE }}
              >
                <Tilt3DCard
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                  }}
                >
                  <div>
                    <div
                      style={{
                        fontFamily: "var(--font-mono)",
                        fontSize: "14px",
                        fontWeight: "700",
                        color: "var(--accent)",
                        marginBottom: "16px",
                      }}
                    >
                      STEP {step.num}
                    </div>
                    <h3
                      style={{
                        fontFamily: "var(--font-serif)",
                        fontSize: "22px",
                        fontWeight: "400",
                        color: "var(--text-1)",
                        marginBottom: "12px",
                      }}
                    >
                      {step.title}
                    </h3>
                    <p style={{ fontSize: "14px", color: "var(--text-2)", lineHeight: "1.6", marginBottom: "16px" }}>
                      {step.desc}
                    </p>
                  </div>

                  <div
                    style={{
                      paddingTop: "14px",
                      borderTop: "1px solid var(--border)",
                      fontSize: "12px",
                      color: "var(--text-3)",
                      lineHeight: "1.5",
                      marginTop: "auto",
                    }}
                  >
                    {step.detail}
                  </div>
                </Tilt3DCard>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── 4. CLOSING CTA ─────────────────────────────────────────── */}
      <section
        style={{
          backgroundColor: "var(--bg-1)",
          borderBottom: "1px solid var(--border)",
          paddingTop: "80px",
          paddingBottom: "80px",
          textAlign: "center",
        }}
      >
        <div className="site-container" style={{ maxWidth: "700px" }}>
          <h2
            style={{
              fontFamily: "var(--font-serif)",
              fontSize: "clamp(34px, 5.5vw, 54px)",
              fontWeight: "400",
              color: "var(--text-1)",
              lineHeight: "1.15",
              marginBottom: "16px",
            }}
          >
            Let's build something for your next project.
          </h2>
          <p
            style={{
              fontSize: "17px",
              color: "var(--text-2)",
              lineHeight: "1.6",
              marginBottom: "36px",
            }}
          >
            Launching a new brand site, automating customer orders, or adding a practical AI assistant? Reach out directly.
          </p>

          <div
            style={{
              display: "flex",
              justifyContent: "center",
              flexWrap: "wrap",
              gap: "16px",
            }}
          >
            <PrimaryButton
              href="https://wa.me/918825714576?text=Hi%20Adithya%2C%20I%20have%20a%20client%20project%20and%20would%20like%20to%20discuss%20working%20together."
              target="_blank"
            >
              <MessageCircle size={16} />
              <span>WhatsApp me</span>
            </PrimaryButton>
            <SecondaryButton href="mailto:adithyaadhi0805@gmail.com">
              <Mail size={16} />
              <span>Email me</span>
            </SecondaryButton>
          </div>
        </div>
      </section>
    </Layout>
  );
}
