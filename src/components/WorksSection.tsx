import React, { useState } from "react";
import { motion } from "framer-motion";
import { ArrowLeft, ArrowRight, Play } from "lucide-react";
import { SELECTED_WORKS, FULL_ARCHIVE, PortfolioItem } from "../data/works";
import { ViewfinderBrackets } from "./ViewfinderBrackets";
import { springFluid, springSnappy } from "../lib/springs";

type ViewMode = "STRIP" | "LIST" | "GRID";

interface WorksSectionProps {
  onSelectWork: (work: PortfolioItem) => void;
  onOpenArchive: () => void;
}

export const WorksSection: React.FC<WorksSectionProps> = ({
  onSelectWork,
  onOpenArchive,
}) => {
  const [mode, setMode] = useState<ViewMode>("STRIP");
  const [activeIndex, setActiveIndex] = useState(0);
  const [hoveredWork, setHoveredWork] = useState<PortfolioItem | null>(null);

  const activeWork = SELECTED_WORKS[activeIndex];

  const step = (dir: -1 | 1) => {
    setActiveIndex(
      (prev) => (prev + dir + SELECTED_WORKS.length) % SELECTED_WORKS.length
    );
  };

  return (
    <section id="work" className="border-t border-black/[0.09] px-[5vw] py-20">
      <div className="mb-12 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="font-mono text-[11px] tracking-[0.18em] uppercase text-[#666560]">
            Archive · 2025–2026
          </p>
          <h2 className="mt-2 font-display font-medium tracking-[-0.03em] text-4xl sm:text-5xl text-[#121211]">
            Selected Works
          </h2>
        </div>

        <div className="flex items-center gap-4">
          <span className="font-mono text-[11px] tracking-[0.14em] text-[#94928B]">
            ALL ({String(SELECTED_WORKS.length).padStart(2, "0")})
          </span>
          <div
            role="tablist"
            aria-label="Portfolio view mode"
            className="inline-flex rounded-full border border-black/[0.09] bg-[#ECEAE3] p-1"
          >
            {(["STRIP", "LIST", "GRID"] as ViewMode[]).map((tab) => {
              const isActive = mode === tab;
              return (
                <button
                  key={tab}
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setMode(tab)}
                  className={`relative px-4 py-1.5 font-mono text-[11px] tracking-[0.14em] transition-colors cursor-pointer ${
                    isActive
                      ? "text-[#F6F5F1]"
                      : "text-[#666560] hover:text-[#121211]"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="view-mode-pill"
                      transition={springFluid}
                      className="absolute inset-0 rounded-full bg-[#121211]"
                    />
                  )}
                  <span className="relative z-10">{tab}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* MODE 1: VIEWFINDER FILM-STRIP */}
      {mode === "STRIP" && (
        <div className="space-y-8">
          <div className="relative flex flex-col items-center justify-center py-6">
            <div className="mb-4 text-center">
              <p className="font-mono text-[10px] tracking-[0.18em] uppercase text-[#94928B]">
                {activeWork.index} · {activeWork.category}
              </p>
              <h3 className="mt-1 font-display font-medium tracking-[-0.03em] text-3xl sm:text-5xl text-[#121211]">
                {activeWork.titleTop}
              </h3>
            </div>

            <div className="relative flex w-full items-center justify-center gap-6 overflow-hidden">
              <button
                type="button"
                onClick={() => step(-1)}
                aria-label="Previous work"
                className="hidden lg:block w-52 shrink-0 aspect-video overflow-hidden rounded-lg border border-black/[0.08] opacity-40 grayscale hover:opacity-70 transition-opacity cursor-pointer"
              >
                <video
                  src={
                    SELECTED_WORKS[
                      (activeIndex - 1 + SELECTED_WORKS.length) %
                        SELECTED_WORKS.length
                    ].src
                  }
                  poster={
                    SELECTED_WORKS[
                      (activeIndex - 1 + SELECTED_WORKS.length) %
                        SELECTED_WORKS.length
                    ].posterSrc
                  }
                  muted
                  playsInline
                  preload="none"
                  className="h-full w-full object-cover"
                />
              </button>

              <div className="relative flex items-center gap-3 sm:gap-5">
                <span
                  aria-hidden="true"
                  className="hidden sm:block font-display text-6xl font-extralight text-[#94928B] select-none"
                >
                  [
                </span>

                <motion.div
                  key={activeWork.id}
                  layoutId={`strip-reel-stage-${activeWork.id}`}
                  onClick={() => onSelectWork(activeWork)}
                  whileHover={{ scale: 1.01 }}
                  whileTap={{ scale: 0.99 }}
                  transition={springSnappy}
                  className="group relative w-[86vw] max-w-2xl aspect-video overflow-hidden rounded-xl border border-black/15 bg-[#121211] shadow-[0_12px_40px_rgba(18,18,17,0.12)] cursor-pointer"
                >
                  <video
                    src={activeWork.previewSrc ?? activeWork.src}
                    poster={activeWork.posterSrc}
                    autoPlay
                    muted
                    loop
                    playsInline
                    className="h-full w-full object-cover"
                  />
                  <ViewfinderBrackets active />
                  <div className="absolute inset-0 flex items-center justify-center bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity">
                    <span className="flex items-center gap-2 rounded-full bg-[#D93829] px-4 py-2 text-xs font-medium text-[#F6F5F1]">
                      <Play className="h-3.5 w-3.5 fill-current" />
                      Open Fullscreen
                    </span>
                  </div>
                </motion.div>

                <span
                  aria-hidden="true"
                  className="hidden sm:block font-display text-6xl font-extralight text-[#94928B] select-none"
                >
                  ]
                </span>
              </div>

              <button
                type="button"
                onClick={() => step(1)}
                aria-label="Next work"
                className="hidden lg:block w-52 shrink-0 aspect-video overflow-hidden rounded-lg border border-black/[0.08] opacity-40 grayscale hover:opacity-70 transition-opacity cursor-pointer"
              >
                <video
                  src={
                    SELECTED_WORKS[(activeIndex + 1) % SELECTED_WORKS.length]
                      .src
                  }
                  poster={
                    SELECTED_WORKS[(activeIndex + 1) % SELECTED_WORKS.length]
                      .posterSrc
                  }
                  muted
                  playsInline
                  preload="none"
                  className="h-full w-full object-cover"
                />
              </button>
            </div>

            <div className="mt-4 flex w-full max-w-2xl flex-col items-center gap-2 text-center">
              <h3 className="font-display font-medium tracking-[-0.03em] text-3xl sm:text-5xl text-[#121211]">
                {activeWork.titleBottom}
              </h3>
              <div className="mt-1 flex flex-wrap items-center justify-center gap-4 font-mono text-[11px] tracking-[0.12em] uppercase text-[#666560]">
                <span>{activeWork.client}</span>
                <span className="text-[#94928B]">•</span>
                <span>{activeWork.specs}</span>
                <span className="text-[#94928B]">•</span>
                <span>{activeWork.timecode}</span>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between border-t border-black/[0.09] pt-5">
            <motion.button
              whileTap={{ scale: 0.95 }}
              transition={springSnappy}
              onClick={() => step(-1)}
              className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.14em] text-[#666560] hover:text-[#121211] cursor-pointer"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Prev
            </motion.button>

            <div className="no-scrollbar flex items-center gap-2 overflow-x-auto px-4">
              {SELECTED_WORKS.map((w, i) => (
                <button
                  key={w.id}
                  onClick={() => setActiveIndex(i)}
                  className={`px-2.5 py-1 font-mono text-[11px] transition-colors cursor-pointer ${
                    i === activeIndex
                      ? "bg-[#121211] text-[#F6F5F1] rounded-sm font-medium"
                      : "text-[#94928B] hover:text-[#121211]"
                  }`}
                >
                  {w.index}
                </button>
              ))}
            </div>

            <motion.button
              whileTap={{ scale: 0.95 }}
              transition={springSnappy}
              onClick={() => step(1)}
              className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.14em] text-[#666560] hover:text-[#121211] cursor-pointer"
            >
              Next
              <ArrowRight className="h-3.5 w-3.5" />
            </motion.button>
          </div>
        </div>
      )}

      {/* MODE 2: EDITORIAL INDEX LIST */}
      {mode === "LIST" && (
        <div className="relative grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="lg:col-span-8">
            {SELECTED_WORKS.map((w) => (
              <div
                key={w.id}
                onMouseEnter={() => setHoveredWork(w)}
                onClick={() => onSelectWork(w)}
                className="group flex flex-col gap-2 border-t border-black/[0.09] py-5 transition-colors hover:bg-black/[0.025] px-2 cursor-pointer sm:flex-row sm:items-center sm:justify-between"
              >
                <div className="flex items-baseline gap-4">
                  <span className="font-mono text-xs text-[#94928B]">
                    {w.index}
                  </span>
                  <span className="font-display font-medium tracking-[-0.02em] text-xl sm:text-2xl text-[#121211] group-hover:text-[#D93829] transition-colors">
                    {w.titleTop} {w.titleBottom}
                  </span>
                </div>

                <div className="flex items-center gap-6 font-mono text-[11px] uppercase tracking-[0.1em] text-[#666560]">
                  <span className="hidden md:inline">{w.category}</span>
                  <span className="text-[#94928B]">{w.year}</span>
                  <span className="text-[#121211] opacity-0 group-hover:opacity-100 transition-opacity">
                    PLAY →
                  </span>
                </div>
              </div>
            ))}
            <div className="border-t border-black/[0.09]" />
          </div>

          <div className="hidden lg:block lg:col-span-4">
            <div className="sticky top-12 overflow-hidden rounded-xl border border-black/[0.09] bg-[#ECEAE3] p-3">
              {(() => {
                const preview = hoveredWork ?? SELECTED_WORKS[0];
                return (
                  <>
                    <div className="relative aspect-video overflow-hidden rounded-lg bg-[#121211]">
                      <video
                        key={preview.previewSrc ?? preview.src}
                        src={preview.previewSrc ?? preview.src}
                        poster={preview.posterSrc}
                        autoPlay
                        muted
                        loop
                        playsInline
                        className="h-full w-full object-cover"
                      />
                      <ViewfinderBrackets active />
                    </div>
                    <div className="mt-3 flex items-center justify-between font-mono text-[11px] text-[#666560]">
                      <span>{preview.client}</span>
                      <span className="text-[#94928B]">{preview.timecode}</span>
                    </div>
                  </>
                );
              })()}
            </div>
          </div>
        </div>
      )}

      {/* MODE 3: ASYMMETRIC GALLERY GRID */}
      {mode === "GRID" && (
        <div className="grid grid-cols-1 gap-x-8 gap-y-12 md:grid-cols-2">
          {SELECTED_WORKS.map((w, idx) => (
            <motion.article
              key={w.id}
              onClick={() => onSelectWork(w)}
              whileHover={{ y: -3 }}
              transition={springSnappy}
              className={`group cursor-pointer ${
                idx % 2 === 1 ? "md:mt-10" : ""
              }`}
            >
              <div className="relative aspect-video overflow-hidden rounded-xl border border-black/[0.09] bg-[#121211]">
                <video
                  src={w.previewSrc ?? w.src}
                  poster={w.posterSrc}
                  muted
                  loop
                  playsInline
                  preload="none"
                  onMouseEnter={(e) => e.currentTarget.play().catch(() => {})}
                  onMouseLeave={(e) => e.currentTarget.pause()}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
                <ViewfinderBrackets active={false} className="group-hover:opacity-100" />
                <span className="absolute top-3 left-3 font-mono text-[10px] tracking-[0.14em] text-white/90 bg-black/55 px-2 py-0.5 rounded">
                  {w.index} · {w.year}
                </span>
              </div>

              <div className="mt-3 flex items-baseline justify-between gap-4">
                <h3 className="font-display font-medium tracking-[-0.02em] text-2xl text-[#121211]">
                  {w.titleTop} {w.titleBottom}
                </h3>
                <span className="font-mono text-[11px] text-[#94928B]">
                  {w.timecode}
                </span>
              </div>
              <p className="mt-0.5 font-mono text-[10px] uppercase tracking-[0.12em] text-[#666560]">
                {w.client}
              </p>
            </motion.article>
          ))}
        </div>
      )}

      {/* Link to Dedicated Full Archive Page */}
      <div className="mt-14 flex items-center justify-between border-t border-black/[0.09] pt-8">
        <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#94928B]">
          Showing {SELECTED_WORKS.length} curated pieces
        </span>
        <motion.button
          type="button"
          whileTap={{ scale: 0.97 }}
          transition={springSnappy}
          onClick={onOpenArchive}
          className="link-sweep-reverse font-mono text-xs uppercase tracking-[0.14em] text-[#121211] cursor-pointer"
        >
          See Full Archive ({FULL_ARCHIVE.length}) →
        </motion.button>
      </div>
    </section>
  );
};
