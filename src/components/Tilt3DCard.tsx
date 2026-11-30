import React, { useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { TRANSITION_EASE } from "@/lib/motion";

interface Tilt3DCardProps {
  children: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
  maxTilt?: number;
  glowColor?: string;
}

/**
 * Interactive 3D perspective card with subtle pointer-driven tilt and radial sheen.
 */
export const Tilt3DCard: React.FC<Tilt3DCardProps> = ({
  children,
  className = "",
  style,
  maxTilt = 6,
  glowColor = "rgba(200, 169, 110, 0.14)",
}) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0, glareX: 50, glareY: 50, hovered: false });

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (shouldReduceMotion || e.pointerType === "touch") return;
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    setTilt({
      rotateX: (0.5 - py) * maxTilt * 2,
      rotateY: (px - 0.5) * maxTilt * 2,
      glareX: px * 100,
      glareY: py * 100,
      hovered: true,
    });
  };

  const handlePointerLeave = () => {
    setTilt({ rotateX: 0, rotateY: 0, glareX: 50, glareY: 50, hovered: false });
  };

  return (
    <div style={{ perspective: "1100px", height: "100%" }}>
      <motion.div
        ref={cardRef}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        animate={
          shouldReduceMotion
            ? undefined
            : {
                rotateX: tilt.rotateX,
                rotateY: tilt.rotateY,
                y: tilt.hovered ? -4 : 0,
              }
        }
        transition={{ type: "spring", stiffness: 260, damping: 24, mass: 0.6 }}
        className={`ds-card ${className}`}
        style={{
          position: "relative",
          transformStyle: "preserve-3d",
          height: "100%",
          borderColor: tilt.hovered ? "var(--border-hover)" : undefined,
          transition: `border-color 0.35s ${TRANSITION_EASE}`,
          ...style,
        }}
      >
        {/* 3D Specular Sheen Overlay */}
        <div
          aria-hidden="true"
          style={{
            position: "absolute",
            inset: 0,
            borderRadius: "inherit",
            pointerEvents: "none",
            opacity: tilt.hovered && !shouldReduceMotion ? 1 : 0,
            transition: "opacity 0.25s ease",
            background: `radial-gradient(circle 280px at ${tilt.glareX}% ${tilt.glareY}%, ${glowColor}, transparent 75%)`,
            zIndex: 0,
          }}
        />
        <div style={{ position: "relative", zIndex: 1, height: "100%", display: "flex", flexDirection: "column" }}>
          {children}
        </div>
      </motion.div>
    </div>
  );
};
