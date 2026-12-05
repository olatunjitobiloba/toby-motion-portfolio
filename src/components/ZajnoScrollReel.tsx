import React, { useRef, useState } from "react";
import {
  motion,
  useMotionValueEvent,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { Play } from "lucide-react";
import { PortfolioItem, SCROLL_REEL_WORKS } from "../data/works";
import { ViewfinderBrackets } from "./ViewfinderBrackets";
import { springSnappy } from "../lib/springs";

interface ZajnoScrollReelProps {
  onSelectWork: (work: PortfolioItem) => void;
}

export const ZajnoScrollReel: React.FC<ZajnoScrollReelProps> = ({
  onSelectWork,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [activeIdx, setActiveIdx] = useState(0);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 26,
    restDelta: 0.001,
  });

  const trackX = useTransform(smoothProgress, [0, 1], ["0%", "-68%"]);
  const railDotY = useTransform(smoothProgress, [0, 1], ["0%", "100%"]);

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    const idx = Math.min(
      SCROLL_REEL_WORKS.length - 1,
      Math.max(0, Math.floor(latest * SCROLL_REEL_WORKS.length))
    );
    if (idx !== activeIdx) setActiveIdx(idx);
  });

  const active = SCROLL_REEL_WORKS[activeIdx];

  return (
    <section
      ref={containerRef}
      aria-label="Scroll-driven reel showcase"
      className="relative h-[220vh] border-t border-black/[0.09] bg-[#F6F5F1]"
    >
      <div className="sticky top-0 flex h-[100dvh] w-full flex-col overflow-hidden lg:flex-row">
        {/* Left Pinned Dark Guide Rail */}
        <div className="flex shrink-0 flex-row items-center justify-between bg-[#121211] px-[5vw] py-5 text-[#F6F5F1] lg:w-72 lg:flex-col lg:items-start lg:px-8 lg:py-12">
          <div>
            <p className="font-mono text-[10px] tracking-[0.18em] uppercase text-[#94928B]">
              Scroll Reel
            </p>
            <div className="mt-2 font-mono text-2xl text-[#F6F5F1]">
              {active.index}
              <span className="text-[#5E5C57]">
                /{String(SCROLL_REEL_WORKS.length).padStart(2, "0")}
              </span>
            </div>
          </div>

          <div className="relative hidden h-40 w-px bg-white/15 lg:block">
            <motion.span
              style={{ top: railDotY }}
              className="absolute -left-[4px] h-2.5 w-2.5 -translate-y-1/2 rounded-full bg-[#D93829]"
            />
          </div>

          <div className="text-right lg:text-left">
            <p className="font-display text-lg font-medium tracking-[-0.02em] text-[#F6F5F1]">
              {active.titleTop} {active.titleBottom}
            </p>
            <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.12em] text-[#94928B]">
              {active.client}
            </p>
          </div>
        </div>

        {/* Right Horizontal Scrubbed Film Rail */}
        <div className="relative flex flex-1 items-center overflow-hidden px-[5vw]">
          <motion.div
            style={{ x: trackX }}
            className="flex items-center gap-8 will-change-transform"
          >
            {SCROLL_REEL_WORKS.map((work, i) => {
              const isFocused = i === activeIdx;
              return (
                <motion.button
                  key={work.id}
                  type="button"
                  onClick={() => onSelectWork(work)}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  transition={springSnappy}
                  className={`group relative w-[78vw] sm:w-[54vw] lg:w-[42vw] shrink-0 text-left cursor-pointer transition-opacity duration-300 ${
                    isFocused ? "opacity-100" : "opacity-65 hover:opacity-95"
                  }`}
                >
                  <div className="relative aspect-video overflow-hidden rounded-xl border border-black/15 bg-[#121211] shadow-[0_14px_40px_rgba(18,18,17,0.12)]">
                    {isFocused ? (
                      <video
                        key={work.previewSrc ?? work.src}
                        src={work.previewSrc ?? work.src}
                        poster={work.posterSrc}
                        autoPlay
                        muted
                        loop
                        playsInline
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <img
                        src={work.posterSrc}
                        alt={`${work.titleTop} ${work.titleBottom}`}
                        loading="lazy"
                        className="h-full w-full object-cover"
                      />
                    )}
                    <ViewfinderBrackets active={isFocused} />

                    <div className="absolute inset-0 flex items-center justify-center bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity">
                      <span className="flex items-center gap-2 rounded-full bg-[#D93829] px-4 py-2 text-xs font-medium text-[#F6F5F1]">
                        <Play className="h-3.5 w-3.5 fill-current" />
                        Watch Fullscreen
                      </span>
                    </div>

                    <span className="absolute top-3 left-3 rounded bg-black/60 px-2 py-0.5 font-mono text-[10px] tracking-[0.14em] text-white">
                      {work.index} · {work.year}
                    </span>
                  </div>

                  <div className="mt-3 flex items-baseline justify-between gap-4">
                    <h3 className="font-display text-xl font-medium tracking-[-0.02em] text-[#121211]">
                      {work.titleTop} {work.titleBottom}
                    </h3>
                    <span className="font-mono text-[11px] text-[#94928B]">
                      {work.timecode}
                    </span>
                  </div>
                </motion.button>
              );
            })}
          </motion.div>
        </div>
      </div>
    </section>
  );
};
