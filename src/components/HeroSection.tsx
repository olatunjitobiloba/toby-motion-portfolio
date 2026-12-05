import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Play } from "lucide-react";
import { PortfolioItem } from "../data/works";
import { ViewfinderBrackets } from "./ViewfinderBrackets";
import { springSnappy, springGentle } from "../lib/springs";

interface HeroSectionProps {
  featured: PortfolioItem;
  onOpenWork: (work: PortfolioItem) => void;
  onOpenArchive: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  featured,
  onOpenWork,
  onOpenArchive,
}) => {
  const [clock, setClock] = useState("");

  useEffect(() => {
    const tick = () => {
      try {
        const now = new Date();
        const fmt = new Intl.DateTimeFormat("en-GB", {
          timeZone: "Africa/Lagos",
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
          hour12: false,
        }).format(now);
        setClock(`WAT ${fmt}`);
      } catch {
        setClock("WAT LIVE");
      }
    };
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);

  return (
    <section className="relative flex min-h-[100dvh] flex-col justify-between px-[5vw] pt-6 pb-[5vh]">
      {/* Sparse 3-zone Top HUD (Obys + Reel Reveal pattern) */}
      <header className="flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <span className="h-2 w-2 rounded-full bg-[#D93829]" aria-hidden="true" />
          <span className="font-mono text-xs tracking-[0.16em] uppercase text-[#F2EFEA]">
            Oluwatobiloba
          </span>
          <span className="hidden sm:inline font-mono text-[11px] tracking-[0.12em] text-[#5E5C57]">
            // {clock}
          </span>
        </div>

        <nav className="hidden md:flex items-center gap-8 text-[13px] text-[#9A9892]">
          <a href="#work" className="link-sweep hover:text-[#F2EFEA] transition-colors">
            Selected Work
          </a>
          <button
            type="button"
            onClick={onOpenArchive}
            className="link-sweep hover:text-[#F2EFEA] transition-colors cursor-pointer"
          >
            Archive
          </button>
          <a href="#craft" className="link-sweep hover:text-[#F2EFEA] transition-colors">
            Pipeline
          </a>
          <a href="#contact" className="link-sweep hover:text-[#F2EFEA] transition-colors">
            Contact
          </a>
        </nav>

        <motion.a
          href="#contact"
          whileTap={{ scale: 0.97 }}
          transition={springSnappy}
          className="rounded-full bg-[#D93829] px-4 py-2 text-xs font-medium tracking-wide text-[#F2EFEA] hover:bg-[#c23123] transition-colors"
        >
          Book a Project
        </motion.a>
      </header>

      {/* Stepped 2-line Masked Kinetic Headline (21st.dev @reacthive/reel-reveal) */}
      <div className="my-auto pt-12 pb-8">
        <p className="nl-fade mb-5 font-mono text-[11px] tracking-[0.18em] uppercase text-[#9A9892]">
          Motion Graphics // Creative Direction // Stage Visuals
        </p>

        <h1 className="font-sans font-normal tracking-[-0.045em] leading-[0.94] text-[clamp(2.9rem,6.9vw,7.4rem)] text-[#F2EFEA]">
          <span className="nl-line block">
            <span>Frames built to hold</span>
          </span>
          <span className="nl-line nl-line-delay block lg:pl-[14vw]">
            <span>
              a room in{" "}
              <em className="font-serif italic font-normal text-[#F2EFEA]">
                motion.
              </em>
            </span>
          </span>
        </h1>
      </div>

      {/* Bottom Split: Editorial Positioning (Left) + Morphing Reel Reveal Card (Right) */}
      <div className="flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
        <div
          className="nl-fade max-w-[26rem]"
          style={{ animationDelay: "0.42s" }}
        >
          <p className="text-[15px] leading-relaxed text-[#9A9892]">
            Motion designer and creative director in Lagos. Making stage
            visuals, title sequences, and animated stories people remember.
          </p>
          <a
            href="#work"
            className="link-sweep-reverse mt-4 inline-block text-sm font-medium text-[#F2EFEA]"
          >
            See Selected Work
          </a>
        </div>

        {/* Corner Showreel Trigger Card with Handwritten Cue + Viewfinder Brackets */}
        <div
          className="nl-fade relative self-start lg:self-end"
          style={{ animationDelay: "0.7s" }}
        >
          {/* Handwritten Caveat annotation + self-drawing SVG arrow */}
          <div
            className="nl-fade pointer-events-none hidden sm:flex items-center gap-1.5 absolute -top-9 -left-24 select-none"
            style={{ animationDelay: "1.25s" }}
          >
            <span className="-rotate-6 font-hand text-xl text-[#5DA9FF]">
              Play 2026 cut
            </span>
            <svg
              width="54"
              height="36"
              viewBox="0 0 54 36"
              fill="none"
              className="text-[#5DA9FF] translate-y-2"
            >
              <path
                d="M2 6 C 18 2, 26 26, 48 24"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                pathLength={1}
                className="nl-draw"
                style={{ animationDelay: "1.45s" }}
              />
              <path
                d="M42 19 L49 24 L43 30"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
                pathLength={1}
                className="nl-draw"
                style={{ animationDelay: "1.85s" }}
              />
            </svg>
          </div>

          <motion.button
            type="button"
            aria-haspopup="dialog"
            onClick={() => onOpenWork(featured)}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            transition={springGentle}
            layoutId={`reel-stage-${featured.id}`}
            className="group relative block w-[clamp(18rem,28vw,28rem)] aspect-video overflow-hidden rounded-xl border border-white/[0.12] bg-[#151518] text-left cursor-pointer"
          >
            <video
              src={featured.src}
              poster={featured.posterSrc}
              autoPlay
              muted
              loop
              playsInline
              className="h-full w-full object-cover opacity-90 group-hover:opacity-100 transition-opacity duration-300"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0D0D0F]/70 via-transparent to-transparent" />
            <ViewfinderBrackets active />

            <div className="absolute bottom-3 left-3 flex items-center gap-2 rounded-full bg-[#F2EFEA] px-3 py-1 text-[11px] font-medium text-[#0D0D0F]">
              <Play className="h-3 w-3 fill-[#D93829] text-[#D93829]" />
              <span>Play Reel</span>
            </div>

            <span className="absolute bottom-3.5 right-3.5 font-mono text-[10px] tracking-[0.12em] text-[#F2EFEA]/80">
              {featured.timecode}
            </span>
          </motion.button>
        </div>
      </div>
    </section>
  );
};
