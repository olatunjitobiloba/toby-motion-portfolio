import React, { useRef } from "react";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";

const StarOutline: React.FC<{ className?: string }> = ({ className = "" }) => (
  <svg
    viewBox="0 0 100 100"
    fill="none"
    className={className}
    aria-hidden="true"
  >
    <path
      d="M50 2 C54 34, 66 46, 98 50 C66 54, 54 66, 50 98 C46 66, 34 54, 2 50 C34 46, 46 34, 50 2 Z"
      stroke="currentColor"
      strokeWidth="1.2"
    />
  </svg>
);

export const KineticBand: React.FC = () => {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 26,
    restDelta: 0.001,
  });

  const xText = useTransform(smoothProgress, [0, 1], ["8%", "-38%"]);
  const rotA = useTransform(smoothProgress, [0, 1], [0, 90]);
  const rotB = useTransform(smoothProgress, [0, 1], [45, -45]);
  const scaleStar = useTransform(smoothProgress, [0, 0.5, 1], [0.82, 1.08, 0.85]);

  return (
    <section
      ref={ref}
      aria-hidden="true"
      className="overflow-hidden border-t border-black/[0.09] bg-[#ECEAE3]/65 py-16 select-none"
    >
      {/* 5 Alternating 4-Point Stars (motion.zajno.com #easing pattern) */}
      <div className="mx-auto mb-10 flex max-w-5xl items-center justify-between px-[5vw] text-[#121211]/60">
        {[0, 1, 2, 3, 4].map((i) => (
          <motion.div
            key={i}
            style={{
              rotate: i % 2 === 0 ? rotA : rotB,
              scale: scaleStar,
              y: i % 2 === 1 ? 14 : -10,
            }}
            className="h-12 w-12 sm:h-16 sm:w-16"
          >
            <StarOutline className="h-full w-full" />
          </motion.div>
        ))}
      </div>

      {/* Giant Horizontal Scroll-Scrubbed Typography */}
      <motion.div style={{ x: xText }} className="whitespace-nowrap">
        <p className="font-display font-medium tracking-[-0.045em] text-[clamp(3.2rem,8vw,8.5rem)] leading-none text-[#121211]">
          FRAMES IN MOTION{" "}
          <span className="text-[#D93829]">·</span> BUILT FOR ROOM SCALE{" "}
          <span className="text-[#D93829]">·</span> 2025–2026 REELS
        </p>
      </motion.div>
    </section>
  );
};
