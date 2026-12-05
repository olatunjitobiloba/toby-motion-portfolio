import React, { useEffect } from "react";
import { motion } from "framer-motion";
import { X, ArrowLeft, ArrowRight } from "lucide-react";
import { PortfolioItem } from "../data/works";
import { springGentle, springSnappy } from "../lib/springs";

interface TheaterModalProps {
  work: PortfolioItem;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
}

export const TheaterModal: React.FC<TheaterModalProps> = ({
  work,
  onClose,
  onPrev,
  onNext,
}) => {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") onPrev();
      if (e.key === "ArrowRight") onNext();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose, onPrev, onNext]);

  return (
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-label={`${work.titleTop} ${work.titleBottom}`}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
      className="fixed inset-0 z-50 flex flex-col justify-between bg-[#0D0D0F]/95 px-[4vw] py-6 backdrop-blur-2xl"
    >
      <div className="flex items-center justify-between text-[11px] font-mono tracking-[0.14em] uppercase text-[#9A9892]">
        <motion.button
          whileTap={{ scale: 0.96 }}
          transition={springSnappy}
          onClick={onClose}
          className="flex items-center gap-2 text-[#F2EFEA] hover:text-[#D93829] transition-colors cursor-pointer"
        >
          <span>← BACK</span>
        </motion.button>

        <div className="hidden md:flex items-center gap-6">
          <span>
            {work.index} // {work.client}
          </span>
          <span className="text-[#5E5C57]">{work.specs}</span>
        </div>

        <motion.button
          whileTap={{ scale: 0.96 }}
          transition={springSnappy}
          onClick={onClose}
          className="flex items-center gap-1.5 rounded-full bg-[#F2EFEA] px-4 py-1.5 text-[#0D0D0F] font-medium hover:bg-white transition-colors cursor-pointer"
        >
          <span>CLOSE</span>
          <X className="h-3.5 w-3.5" />
        </motion.button>
      </div>

      <div className="relative my-auto flex items-center justify-center gap-4 py-4">
        <motion.button
          whileTap={{ scale: 0.94 }}
          transition={springSnappy}
          onClick={onPrev}
          aria-label="Previous item"
          className="hidden sm:flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/[0.1] text-[#9A9892] hover:border-white/30 hover:text-[#F2EFEA] transition-colors cursor-pointer"
        >
          <ArrowLeft className="h-4 w-4" />
        </motion.button>

        <motion.div
          layoutId={`reel-stage-${work.id}`}
          transition={springGentle}
          className="relative w-full max-w-5xl overflow-hidden rounded-xl border border-white/[0.1] bg-[#151518]"
        >
          {work.kind === "video" ? (
            <video
              key={work.src}
              src={work.src}
              poster={work.posterSrc}
              controls
              autoPlay
              loop
              playsInline
              className="max-h-[72vh] w-full object-contain bg-[#0D0D0F]"
            />
          ) : (
            <img
              key={work.src}
              src={work.src}
              alt={`${work.titleTop} ${work.titleBottom}`}
              className="max-h-[72vh] w-full object-contain bg-[#0D0D0F]"
            />
          )}
        </motion.div>

        <motion.button
          whileTap={{ scale: 0.94 }}
          transition={springSnappy}
          onClick={onNext}
          aria-label="Next item"
          className="hidden sm:flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/[0.1] text-[#9A9892] hover:border-white/30 hover:text-[#F2EFEA] transition-colors cursor-pointer"
        >
          <ArrowRight className="h-4 w-4" />
        </motion.button>
      </div>

      <div className="flex flex-col gap-2 border-t border-white/[0.08] pt-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#9A9892]">
            {work.category} — {work.year}
          </p>
          <h2 className="mt-1 font-serif text-3xl sm:text-4xl italic text-[#F2EFEA]">
            {work.titleTop} <span className="not-italic">{work.titleBottom}</span>
          </h2>
        </div>

        <div className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#5E5C57]">
          {work.client} // {work.timecode}
        </div>
      </div>
    </motion.div>
  );
};
