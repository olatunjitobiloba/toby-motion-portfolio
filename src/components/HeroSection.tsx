import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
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
  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  const headlineY = useTransform(scrollYProgress, [0, 1], [0, -64]);
  const headlineOpacity = useTransform(scrollYProgress, [0, 0.75], [1, 0.2]);
  const cardScale = useTransform(scrollYProgress, [0, 1], [1, 1.08]);
  const cardY = useTransform(scrollYProgress, [0, 1], [0, -32]);

  return (
    <section
      ref={heroRef}
      className="relative flex min-h-[100dvh] flex-col justify-between overflow-hidden px-[5vw] pt-6 pb-[5vh]"
    >
      {/* Sparse 3-zone Top HUD */}
      <header className="flex items-center justify-between gap-4 border-b border-black/[0.09] pb-4">
        <span className="font-mono text-xs tracking-[0.16em] uppercase text-[#121211]">
          Oluwatobiloba
        </span>

        <nav className="hidden md:flex items-center gap-8 text-[13px] font-medium text-[#666560]">
          <a href="#work" className="link-sweep hover:text-[#121211] transition-colors">
            Selected Work
          </a>
          <button
            type="button"
            onClick={onOpenArchive}
            className="link-sweep hover:text-[#121211] transition-colors cursor-pointer"
          >
            Archive
          </button>
          <a href="#craft" className="link-sweep hover:text-[#121211] transition-colors">
            Disciplines
          </a>
          <a href="#contact" className="link-sweep hover:text-[#121211] transition-colors">
            Contact
          </a>
        </nav>

        <motion.a
          href="#contact"
          whileTap={{ scale: 0.97 }}
          transition={springSnappy}
          className="rounded-full bg-[#121211] px-4 py-2 text-xs font-medium tracking-wide text-[#F6F5F1] hover:bg-[#D93829] transition-colors"
        >
          Book a Project
        </motion.a>
      </header>

      {/* Stepped 2-line Masked Kinetic Headline with Scroll Parallax */}
      <motion.div
        style={{ y: headlineY, opacity: headlineOpacity }}
        className="my-auto pt-12 pb-8"
      >
        <p className="nl-fade mb-5 font-mono text-[11px] tracking-[0.18em] uppercase text-[#666560]">
          Motion Graphics · Creative Direction · Stage Visuals
        </p>

        <h1 className="font-display font-medium tracking-[-0.045em] leading-[1.02] text-[clamp(3.1rem,7.2vw,7.8rem)] text-[#121211]">
          <span className="nl-line block">
            <span>I bring events</span>
          </span>
          <span className="nl-line nl-line-delay block lg:pl-[14vw]">
            <span>
              to <span className="text-[#D93829]">life.</span>
            </span>
          </span>
        </h1>

        <p
          className="nl-fade mt-5 lg:pl-[14vw] text-base sm:text-xl font-normal tracking-[-0.015em] text-[#666560]"
          style={{ animationDelay: "0.28s" }}
        >
          I design the graphics first, then animate them.
        </p>
      </motion.div>

      {/* Bottom Split: Plain Studio Bio (Left) + Morphing Reel Reveal Card (Right) */}
      <div className="flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
        <div
          className="nl-fade max-w-[26rem]"
          style={{ animationDelay: "0.42s" }}
        >
          <p className="text-[15px] leading-relaxed text-[#666560]">
            Motion designer and creative director in Lagos. Making stage
            visuals, title sequences, and animated stories people remember.
          </p>
          <a
            href="#work"
            className="link-sweep-reverse mt-4 inline-block text-sm font-semibold text-[#121211]"
          >
            See Selected Work
          </a>
        </div>

        {/* Corner Showreel Trigger Card */}
        <motion.div
          style={{ scale: cardScale, y: cardY }}
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.25, ease: [0.19, 1, 0.22, 1] }}
          className="relative self-start lg:self-end"
        >
          <div
            className="nl-fade pointer-events-none flex items-center gap-1.5 mb-2 pl-1 lg:mb-0 lg:pl-0 lg:absolute lg:-top-9 lg:-left-24 select-none"
            style={{ animationDelay: "1.25s" }}
          >
            <span className="-rotate-6 font-hand text-xl text-[#2563EB]">
              Play 2026 cut
            </span>
            <svg
              width="54"
              height="36"
              viewBox="0 0 54 36"
              fill="none"
              className="text-[#2563EB] translate-y-2"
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
            layoutId="hero-reel-stage"
            className="group relative block w-[clamp(18rem,28vw,28rem)] aspect-video overflow-hidden rounded-xl border border-black/15 bg-[#121211] text-left shadow-[0_8px_30px_rgba(18,18,17,0.1)] cursor-pointer"
          >
            <video
              src={featured.previewSrc ?? featured.src}
              poster={featured.posterSrc}
              autoPlay
              muted
              loop
              playsInline
              className="h-full w-full object-cover opacity-95 group-hover:opacity-100 transition-opacity duration-300"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent" />
            <ViewfinderBrackets active />

            <div className="absolute bottom-3 left-3 flex items-center gap-2 rounded-full bg-[#F6F5F1] px-3 py-1 text-[11px] font-medium text-[#121211]">
              <Play className="h-3 w-3 fill-[#D93829] text-[#D93829]" />
              <span>Play Reel</span>
            </div>

            <span className="absolute bottom-3.5 right-3.5 font-mono text-[10px] tracking-[0.12em] text-white/85">
              {featured.timecode}
            </span>
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
};
