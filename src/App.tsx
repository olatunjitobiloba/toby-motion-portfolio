import React, { useEffect, useState } from "react";
import { AnimatePresence, motion, MotionConfig, useScroll } from "framer-motion";
import {
  FULL_ARCHIVE,
  PortfolioItem,
  SCROLL_REEL_WORKS,
} from "./data/works";
import { HeroSection } from "./components/HeroSection";
import { ZajnoScrollReel } from "./components/ZajnoScrollReel";
import { KineticBand } from "./components/KineticBand";
import { WorksSection } from "./components/WorksSection";
import { ArchiveSection } from "./components/ArchiveSection";
import { TheaterModal } from "./components/TheaterModal";

export function App() {
  const [selectedWork, setSelectedWork] = useState<PortfolioItem | null>(null);
  const [page, setPage] = useState<"home" | "archive">(() =>
    window.location.hash === "#/archive" ? "archive" : "home"
  );
  const { scrollYProgress } = useScroll();

  useEffect(() => {
    const onHash = () => {
      setPage(window.location.hash === "#/archive" ? "archive" : "home");
    };
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);

  const navigateTo = (target: "home" | "archive") => {
    window.location.hash = target === "archive" ? "#/archive" : "#/";
    setPage(target);
    window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
  };

  const stepSelected = (dir: -1 | 1) => {
    if (!selectedWork) return;
    const idx = FULL_ARCHIVE.findIndex((w) => w.id === selectedWork.id);
    const nextIdx = (idx + dir + FULL_ARCHIVE.length) % FULL_ARCHIVE.length;
    setSelectedWork(FULL_ARCHIVE[nextIdx]);
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-[100dvh] bg-[#F6F5F1] text-[#121211]">
        {/* Fixed top scroll-progress hairline */}
        <motion.div
          style={{ scaleX: scrollYProgress, transformOrigin: "0% 50%" }}
          className="fixed top-0 left-0 right-0 z-40 h-[2px] bg-[#D93829]"
          aria-hidden="true"
        />

        {page === "archive" ? (
          <ArchiveSection
            onSelectItem={(item) => setSelectedWork(item)}
            onBackHome={() => navigateTo("home")}
          />
        ) : (
          <>
            <main>
              <HeroSection
                featured={SCROLL_REEL_WORKS[0]}
                onOpenWork={(w) => setSelectedWork(w)}
                onOpenArchive={() => navigateTo("archive")}
              />

              <ZajnoScrollReel onSelectWork={(w) => setSelectedWork(w)} />

              <KineticBand />

              <WorksSection
                onSelectWork={(w) => setSelectedWork(w)}
                onOpenArchive={() => navigateTo("archive")}
              />

              <section
                id="craft"
                className="border-t border-black/[0.09] px-[5vw] py-20"
              >
                <div className="mb-12 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
                  <h2 className="font-display font-medium tracking-[-0.03em] text-4xl sm:text-5xl text-[#121211]">
                    What I make
                  </h2>
                  <div className="md:text-right">
                    <p className="font-mono text-[11px] tracking-[0.18em] uppercase text-[#94928B]">
                      Tools Used
                    </p>
                    <p className="mt-1 text-sm leading-relaxed text-[#666560]">
                      After Effects, Photoshop, and Premiere Pro.
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-8 border-t border-black/[0.09] pt-10 md:grid-cols-3">
                  <div>
                    <span className="font-mono text-xs text-[#D93829]">01</span>
                    <h3 className="mt-2 font-display font-medium tracking-[-0.02em] text-2xl text-[#121211]">
                      Stage &amp; Event Motion
                    </h3>
                    <p className="mt-1.5 text-sm text-[#666560]">
                      LED wall loops and live show visuals.
                    </p>
                  </div>

                  <div>
                    <span className="font-mono text-xs text-[#D93829]">02</span>
                    <h3 className="mt-2 font-display font-medium tracking-[-0.02em] text-2xl text-[#121211]">
                      Poster-to-Motion
                    </h3>
                    <p className="mt-1.5 text-sm text-[#666560]">
                      Turning still key art into moving titles.
                    </p>
                  </div>

                  <div>
                    <span className="font-mono text-xs text-[#D93829]">03</span>
                    <h3 className="mt-2 font-display font-medium tracking-[-0.02em] text-2xl text-[#121211]">
                      Title Sequences &amp; Edits
                    </h3>
                    <p className="mt-1.5 text-sm text-[#666560]">
                      Teasers, broadcast promos, and rhythm-driven cuts.
                    </p>
                  </div>
                </div>
              </section>
            </main>

            <footer
              id="contact"
              className="border-t border-black/[0.09] px-[5vw] py-16"
            >
              <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
                <div>
                  <p className="font-mono text-[11px] tracking-[0.18em] uppercase text-[#666560]">
                    Available for Commissions &amp; Creative Direction
                  </p>
                  <a
                    href="mailto:olatunjitobiloba05@gmail.com"
                    className="link-sweep mt-3 inline-block font-display font-medium tracking-[-0.03em] text-3xl sm:text-5xl text-[#121211]"
                  >
                    olatunjitobiloba05@gmail.com
                  </a>
                </div>

                <div className="font-mono text-[11px] tracking-[0.12em] uppercase text-[#94928B]">
                  © 2026 Oluwatobiloba Olatunji · Motion Portfolio
                </div>
              </div>
            </footer>
          </>
        )}

        <AnimatePresence>
          {selectedWork && (
            <TheaterModal
              work={selectedWork}
              onClose={() => setSelectedWork(null)}
              onPrev={() => stepSelected(-1)}
              onNext={() => stepSelected(1)}
            />
          )}
        </AnimatePresence>
      </div>
    </MotionConfig>
  );
}

export default App;
