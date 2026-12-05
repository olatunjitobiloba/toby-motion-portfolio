import React, { useState } from "react";
import { motion } from "framer-motion";
import { ArrowLeft } from "lucide-react";
import { ArchiveCategory, FULL_ARCHIVE, PortfolioItem } from "../data/works";
import { ViewfinderBrackets } from "./ViewfinderBrackets";
import { springFluid, springSnappy } from "../lib/springs";

type FilterTab = "ALL" | ArchiveCategory;

const FILTERS: FilterTab[] = [
  "ALL",
  "STAGE MOTION",
  "SONG COVERS",
  "TEASERS & EDITS",
  "DESIGNS",
];

interface ArchivePageProps {
  onSelectItem: (item: PortfolioItem) => void;
  onBackHome: () => void;
}

export const ArchiveSection: React.FC<ArchivePageProps> = ({
  onSelectItem,
  onBackHome,
}) => {
  const [filter, setFilter] = useState<FilterTab>("ALL");

  const items =
    filter === "ALL"
      ? FULL_ARCHIVE
      : FULL_ARCHIVE.filter((it) => it.category === filter);

  return (
    <div className="min-h-[100dvh] px-[5vw] pt-6 pb-24">
      <header className="mb-14 flex items-center justify-between gap-4 border-b border-black/[0.09] pb-5">
        <motion.button
          type="button"
          whileTap={{ scale: 0.96 }}
          transition={springSnappy}
          onClick={onBackHome}
          className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.14em] text-[#121211] hover:text-[#D93829] transition-colors cursor-pointer"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>Back to Portfolio</span>
        </motion.button>

        <span className="hidden sm:inline font-mono text-[11px] tracking-[0.16em] uppercase text-[#94928B]">
          Oluwatobiloba · Archive
        </span>

        <a
          href="mailto:olatunjitobiloba05@gmail.com"
          className="rounded-full bg-[#121211] px-4 py-2 text-xs font-medium tracking-wide text-[#F6F5F1] hover:bg-[#D93829] transition-colors"
        >
          Book a Project
        </a>
      </header>

      <div className="mb-12 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="font-mono text-[11px] tracking-[0.18em] uppercase text-[#666560]">
            Complete Catalog · {String(items.length).padStart(2, "0")} Items
          </p>
          <h1 className="mt-2 font-display font-medium tracking-[-0.035em] text-5xl sm:text-6xl text-[#121211]">
            Full Archive
          </h1>
        </div>

        <div
          role="tablist"
          aria-label="Filter archive by category"
          className="no-scrollbar flex items-center gap-1 overflow-x-auto rounded-full border border-black/[0.09] bg-[#ECEAE3] p-1"
        >
          {FILTERS.map((tab) => {
            const active = filter === tab;
            return (
              <button
                key={tab}
                role="tab"
                aria-selected={active}
                onClick={() => setFilter(tab)}
                className={`relative shrink-0 px-3.5 py-1.5 font-mono text-[10px] tracking-[0.14em] transition-colors cursor-pointer ${
                  active
                    ? "text-[#F6F5F1]"
                    : "text-[#666560] hover:text-[#121211]"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="archive-filter-pill"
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

      <div className="grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((item) => (
          <motion.article
            key={item.id}
            onClick={() => onSelectItem(item)}
            whileHover={{ y: -3 }}
            transition={springSnappy}
            className="group cursor-pointer"
          >
            <div className="relative aspect-video overflow-hidden rounded-xl border border-black/[0.09] bg-[#121211]">
              {item.kind === "video" ? (
                <video
                  src={item.previewSrc ?? item.src}
                  poster={item.posterSrc}
                  muted
                  loop
                  playsInline
                  preload="none"
                  onMouseEnter={(e) => e.currentTarget.play().catch(() => {})}
                  onMouseLeave={(e) => e.currentTarget.pause()}
                  className={`h-full w-full ${
                    item.fit === "contain" ? "object-contain" : "object-cover"
                  } transition-transform duration-500 group-hover:scale-[1.03]`}
                />
              ) : (
                <img
                  src={item.src}
                  alt={`${item.titleTop} ${item.titleBottom}`.trim()}
                  loading="lazy"
                  className={`h-full w-full ${
                    item.fit === "contain" ? "object-contain" : "object-cover"
                  } transition-transform duration-500 group-hover:scale-[1.03]`}
                />
              )}
              <ViewfinderBrackets
                active={false}
                className="group-hover:opacity-100"
              />
              <span className="absolute top-3 left-3 font-mono text-[10px] tracking-[0.14em] text-white/90 bg-black/55 px-2 py-0.5 rounded">
                {item.index} · {item.year}
              </span>
            </div>

            <div className="mt-3 flex items-baseline justify-between gap-4">
              <h3 className="font-display font-medium tracking-[-0.02em] text-xl text-[#121211]">
                {item.titleTop} {item.titleBottom}
              </h3>
              <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#94928B]">
                {item.timecode}
              </span>
            </div>
            <p className="mt-0.5 font-mono text-[10px] uppercase tracking-[0.12em] text-[#666560]">
              {item.client}
            </p>
          </motion.article>
        ))}
      </div>
    </div>
  );
};
