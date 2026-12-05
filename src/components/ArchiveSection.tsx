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
      {/* Top HUD Bar */}
      <header className="mb-14 flex items-center justify-between gap-4 border-b border-white/[0.08] pb-5">
        <motion.button
          type="button"
          whileTap={{ scale: 0.96 }}
          transition={springSnappy}
          onClick={onBackHome}
          className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.14em] text-[#F2EFEA] hover:text-[#D93829] transition-colors cursor-pointer"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>Back to Portfolio</span>
        </motion.button>

        <span className="hidden sm:inline font-mono text-[11px] tracking-[0.16em] uppercase text-[#5E5C57]">
          Oluwatobiloba // Archive
        </span>

        <a
          href="mailto:olatunjitobiloba05@gmail.com"
          className="rounded-full bg-[#D93829] px-4 py-2 text-xs font-medium tracking-wide text-[#F2EFEA] hover:bg-[#c23123] transition-colors"
        >
          Book a Project
        </a>
      </header>

      <div className="mb-12 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="font-mono text-[11px] tracking-[0.18em] uppercase text-[#9A9892]">
            Complete Catalog // {String(items.length).padStart(2, "0")} Items
          </p>
          <h1 className="mt-2 font-serif text-5xl sm:text-6xl text-[#F2EFEA]">
            Full <em className="italic">Archive</em>
          </h1>
        </div>

        <div
          role="tablist"
          aria-label="Filter archive by category"
          className="no-scrollbar flex items-center gap-1 overflow-x-auto rounded-full border border-white/[0.08] bg-[#151518] p-1"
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
                    ? "text-[#0D0D0F]"
                    : "text-[#9A9892] hover:text-[#F2EFEA]"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="archive-filter-pill"
                    transition={springFluid}
                    className="absolute inset-0 rounded-full bg-[#F2EFEA]"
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
            <div className="relative aspect-video overflow-hidden rounded-xl border border-white/[0.08] bg-[#151518]">
              {item.kind === "video" ? (
                <video
                  src={item.src}
                  poster={item.posterSrc}
                  muted
                  loop
                  playsInline
                  preload="none"
                  onMouseEnter={(e) => e.currentTarget.play().catch(() => {})}
                  onMouseLeave={(e) => e.currentTarget.pause()}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
              ) : (
                <img
                  src={item.src}
                  alt={`${item.titleTop} ${item.titleBottom}`}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
              )}
              <ViewfinderBrackets
                active={false}
                className="group-hover:opacity-100"
              />
              <span className="absolute top-3 left-3 font-mono text-[10px] tracking-[0.14em] text-[#F2EFEA]/80 bg-[#0D0D0F]/65 px-2 py-0.5 rounded">
                {item.index} // {item.year}
              </span>
            </div>

            <div className="mt-3 flex items-baseline justify-between gap-4">
              <h3 className="font-serif text-2xl text-[#F2EFEA]">
                <em className="italic">{item.titleTop}</em> {item.titleBottom}
              </h3>
              <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#5E5C57]">
                {item.timecode}
              </span>
            </div>
            <p className="mt-0.5 font-mono text-[10px] uppercase tracking-[0.12em] text-[#9A9892]">
              {item.client}
            </p>
          </motion.article>
        ))}
      </div>
    </div>
  );
};
