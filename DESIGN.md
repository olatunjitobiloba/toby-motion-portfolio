# DESIGN.md — Oluwatobiloba (Toby) Olatunji | Motion Graphics & Creative Direction Portfolio

## Design Read
Solo motion graphics & visual direction portfolio for creative directors, churches/events, and brand/product teams, combining a dark cinema-grade editorial language with tactile Apple/Emil Kowalski spring physics, `21st.dev` `@reacthive/reel-reveal` kinetic choreography, and Dribbble `Jason Bergh` + `Obys` viewfinder film-strip framing.

- **Dials:** `DESIGN_VARIANCE: 8` | `MOTION_INTENSITY: 7` | `VISUAL_DENSITY: 3`

## 1. Visual Atmosphere
- **Mood:** Obsidian film bay — calm, high-contrast, theatrical negative space where moving frames provide all the color and energy.
- **Anti-Slop Contract:** Zero card-in-a-card nesting, zero purple/blue AI neon glows, zero pure `#000000` flat void, zero `Inter`, zero bouncing scroll arrows or "Scroll to explore" filler.

## 2. Color Calibration
| Token | Hex | Functional Role |
|---|---|---|
| `--bg-canvas` | `#0D0D0F` | Obsidian studio canvas |
| `--bg-surface` | `#151518` | Elevated film-bay surface & modal stage |
| `--ink-primary` | `#F2EFEA` | Warm silver-cream headlines & active labels |
| `--ink-secondary` | `#9A9892` | Muted stone body copy & descriptions |
| `--ink-tertiary` | `#5E5C57` | Film-edge metadata, timecodes, FPS specs |
| `--border-hairline` | `rgba(242, 239, 234, 0.08)` | 1px architectural grid & row dividers |
| `--accent-tally` | `#D93829` | Cinema tally red (<75% sat): live dot, primary CTA, Play Reel badge |
| `--accent-note` | `#5DA9FF` | Blueprint annotation ink for handwritten Cue & SVG arrow |

## 3. Typographic Architecture
- **Display Kinetic Sans:** `Geist` (`clamp(3.1rem, 6.7vw, 7.4rem)`, `leading-[0.94]`, `tracking-[-0.045em]`) — stepped 2-line hero thesis.
- **Editorial Display Serif:** `Instrument Serif` (regular + italic) — split above/below viewfinder project frames (`Jason Bergh` pattern).
- **Telemetry & Timecode Mono:** `JetBrains Mono` — `00:00:54`, `29.97 FPS`, `16:9`, live `WAT` studio clock (`Obys` pattern).
- **Handwritten Cue:** `Caveat` — `"Play 2026 Reel"` + self-drawing SVG arrow (`21st.dev Reel Reveal` pattern).

## 4. Signature Interactions (Reverse-Engineered)
1. **Stepped Masked Hero + Morphing Reel Reveal (`21st.dev @reacthive`):** Two-line masked `translateY(105%) -> 0` entrance (`cubic-bezier(0.19, 1, 0.22, 1)`), bottom-left concise manifesto + reverse-sweeping underline CTA, bottom-right live muted looping showreel card with corner viewfinder brackets (`┌ ┐ └ ┘`) that morphs via Framer Motion `layoutId="theater-stage"` (`springGentle`) into a full-screen theater player (`PREV` / `NEXT` / `CLOSE`).
2. **3-Mode Work Switcher (`STRIP` / `LIST` / `GRID` — `Obys` + `Jason Bergh`):** Sliding pill indicator (`layoutId="view-mode-pill"`, `springFluid`) toggling between:
   - `STRIP`: Center `[   ]` viewfinder aperture keeping the active project in full color with split `Instrument Serif` title while adjacent frames stay desaturated (`grayscale opacity-45`).
   - `LIST`: Dense hairline index rows with hover-floating live video preview.
   - `GRID`: 2-column asymmetric gallery with hover-to-play `<video>` frames and 1px hairline borders.
3. **Emil Kowalski Spring Physics:** `springSnappy` (`400/30/0.8`), `springFluid` (`300/28/1`), `springGentle` (`200/24/1.1`), tactile `active:scale-[0.98]`, full `prefers-reduced-motion` support.
