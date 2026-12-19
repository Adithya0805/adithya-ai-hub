import { motion, useScroll, useSpring } from "framer-motion";

export function ScrollProgressBar() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 32,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      className="fixed left-0 right-0 top-0 z-[120] h-[2px] origin-left bg-gradient-to-r from-[#2563EB] via-[#60A5FA] to-[#F4F6FA]"
      style={{ scaleX }}
    />
  );
}

export default ScrollProgressBar;
