import React from "react";
import { motion, HTMLMotionProps } from "framer-motion";
import { hoverLift } from "@/lib/motion";

interface DesignSystemCardProps extends HTMLMotionProps<"div"> {
  children: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
  hoverEffect?: boolean;
}

export const DesignSystemCard: React.FC<DesignSystemCardProps> = ({
  children,
  className = "",
  style,
  hoverEffect = true,
  ...props
}) => {
  return (
    <motion.div
      whileHover={hoverEffect ? hoverLift : undefined}
      className={`ds-card ${className}`}
      style={style}
      {...props}
    >
      {children}
    </motion.div>
  );
};
