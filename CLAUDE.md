# DESIGN & ENGINEERING STANDARDS (2026 MODERN WEB)

You are building a modern, bleeding-edge 2026 web experience, never a dated 2018 template.

## BANNED "OLD WEBSITE" PATTERNS (NEVER USE)

- NO boxy cards with heavy `box-shadow` or outdated Bootstrap-style 3-column feature grids.
- NO centered hero text with generic stock illustrations or two floating pill buttons.
- NO basic `transition: all 0.3s ease` opacity fades or clunky jQuery-style carousels.
- NO cluttered navbars with 6+ links. Use a minimal floating or hairline-bordered header with 3–4 items max.
- NO dated gradient blobs, neon glows, or generic SaaS templates.

## MANDATORY 2026 VISUAL & MOTION ARCHITECTURE

- **Layout:** Asymmetric Swiss/editorial grids, generous negative space, full-bleed sections, and crisp `1px solid` hairline dividers (`rgba(255,255,255,0.1)` or `rgba(0,0,0,0.1)`).
- **Typography:** Extreme scale contrast using fluid `clamp()` sizing, tight negative letter-spacing (`-0.04em`) on display headings, paired with technical monospace metadata (`JetBrains Mono` / `Geist Mono`).
- **Motion physics:** Use `Lenis` for inertial smooth scroll and `GSAP` (`ScrollTrigger`) or `Motion` with weighted, exponential easing (`cubic-bezier(0.16, 1, 0.3, 1)`). Animate GPU-composited properties only (`transform`, `opacity`, `clip-path`).
- **Micro-interactions:** Masked line-by-line text reveals (`overflow: hidden` + `translateY`), `clip-path` image wipes, magnetic cursor targets, and scroll-linked velocity/parallax effects.
- **Color restraint:** Max 2 surface tones + 1 sharp accent color. Use subtle SVG noise/grain texture for tactile depth instead of flat digital colors.

## HOW THIS REPO MEETS THEM (keep it that way)

- Tokens live at the top of `src/styles/index.css`: two surfaces (`--bg`, `--surface`), one accent (`--accent`), hairlines (`--border`, `--border-strong`), fluid type (`--fs-*`) and the house easing (`--ease-out-expo`). Do not add a third surface or a second accent.
- The same curve exists in GSAP as the `studio` CustomEase (`src/lib/gsap.ts`); use it instead of ad-hoc eases.
- Header navigation is capped at four links (`headerNav` in `src/data/navigation.ts`); everything else is reachable from the menu sheet, footer index, and Ctrl+K palette.
- Reveals use `RevealText` (SplitText masks) and `useBatchReveal`; do not reintroduce CSS opacity-toggle hooks.
- Content (projects, certificates, copy, links) lives in `src/data/`; change it there, not in components.
- Before shipping: `npm run build` must pass with no warnings, with no horizontal overflow at 360–1920px and no console errors.
