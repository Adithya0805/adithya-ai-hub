import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";

interface LogoProps {
  variant?: "mark-only" | "full" | "stacked";
  size?: "sm" | "md" | "lg";
  className?: string;
  linkToHome?: boolean;
}

export function Logo({
  variant = "full",
  size = "md",
  className = "",
  linkToHome = true,
}: LogoProps) {
  // A clean monogram — no box, no pill, just the letter in serif
  const logoMark = (
    <span
      style={{
        fontFamily: "var(--font-serif)",
        fontSize: size === "sm" ? "22px" : size === "lg" ? "30px" : "26px",
        color: "#151515",
        fontWeight: "700",
        lineHeight: 1,
        letterSpacing: "-1px",
        flexShrink: 0,
      }}
    >
      A
    </span>
  );

  const typography = (
    <div style={{ display: "flex", flexDirection: "column", lineHeight: 1 }}>
      <div style={{ display: "flex", alignItems: "baseline", gap: "7px" }}>
        <span
          style={{
            fontFamily: "var(--font-serif)",
            fontSize: size === "sm" ? "17px" : size === "lg" ? "24px" : "20px",
            fontWeight: "600",
            color: "#151515",
            letterSpacing: "-0.5px",
          }}
        >
          DITHYA
        </span>
        <span
          style={{
            fontFamily: "var(--font-mono)",
            fontSize: "9px",
            fontWeight: "600",
            letterSpacing: "1.5px",
            color: "#6B665E",
            textTransform: "uppercase",
          }}
        >
          AI
        </span>
      </div>
    </div>
  );

  const content = (
    <motion.div
      whileHover={{ opacity: 0.75 }}
      transition={{ duration: 0.15 }}
      style={{
        display: "inline-flex",
        alignItems: "baseline",
        gap: "2px",
        textDecoration: "none",
        cursor: "pointer",
      }}
      className={className}
    >
      {logoMark}
      {variant !== "mark-only" && typography}
    </motion.div>
  );

  if (linkToHome) {
    return (
      <Link
        to="/"
        style={{
          textDecoration: "none",
          display: "inline-flex",
          alignItems: "center",
        }}
        aria-label="Adithya — Home"
      >
        {content}
      </Link>
    );
  }

  return content;
}

export default Logo;
