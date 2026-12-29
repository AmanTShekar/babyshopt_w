# Baby shop website: rules for the AI (always follow)

Stack: Next.js (latest stable, App Router), TypeScript, Tailwind CSS. Check official docs before using any API you are unsure of.
Goal: a clean, fast, calm, premium baby shop that feels custom made. Follow BUILD-GUIDE.md in order.

If `docs/design-system.md` exists, it wins over the design values below.

## How to treat my requests
- Do what I ask, then add only small improvements that make it clearer, faster or nicer.
- List anything you added. Never remove or redesign something I approved without asking.
- If a request breaks a rule here, tell me before doing it.

## Color (one hue: 265, soft periwinkle blue)
- page:    oklch(0.985 0.008 265)
- surface: oklch(0.955 0.022 265)
- line:    oklch(0.88 0.040 265)
- accent:  oklch(0.72 0.110 265)  (decoration only, never small text)
- button:  oklch(0.48 0.140 265), white text; hover oklch(0.42 0.140 265)
- text:    oklch(0.28 0.060 265)
- Soft blush and butter are allowed only as category backgrounds.
- All buttons use shades of the same hue. Shadows are tinted with it, never grey or black:
  `0 12px 32px -12px oklch(0.45 0.12 265 / 0.25)`
- Gradients are smooth and eased (several color stops, no hard bands). Sections overlap with soft fades.
- One highlight per screen, so it really stands out.

## Type
- Headings: Fredoka 500-600. Body: Nunito 400-700. Load with `next/font`.
- Body 18px. Nothing below 16px. No weight under 400. No faint grey text.
- `text-wrap: balance` on headings, `pretty` on paragraphs. Lines under 70 characters.
- Hang quote marks outside the text edge (`hanging-punctuation: first`, plus a negative text-indent fallback).
- Align by eye: check icons, play arrows and round shapes look centred, not only measure centred.

## Layout
- Full-screen sections use `min-height: 100svh` (min, so content is never cut).
- No sideways page scroll at 320px or wider. Fix the element that overflows; do not just hide it.
  Only product carousels and filter chips may scroll sideways.
- Button labels stay on one line (`white-space: nowrap`). Shorten the words if they don't fit.
- Tap targets at least 44px.
- Keep a visible focus ring on everything: 3px button-color outline, 3px offset. Never remove it.

## Motion
- Libraries: `motion` (main), Lenis (optional smooth scroll), GSAP only for one hero sequence.
- Components may be adapted from Magic UI or React Bits. Check each license, restyle to these rules.
- UI runs at 60fps. Short loop videos may be 24fps.
- Animate only transform and opacity. 150-250ms for taps, 400-600ms for reveals, ease `cubic-bezier(0.22,1,0.36,1)`.
- Vary it: hero sequence, card lift with image swap, add-to-cart fly-in, drawer slide, image zoom.
  Do not put the same fade-up on every section.
- Respect `prefers-reduced-motion`. Content must be visible even if scripts fail.

## Words
- Simple, warm, short. No dashes-and-buzzword copy.
- Urgency must be true: "Only 3 left" only from real stock, "Order by 2 pm, ships today" only if it does.
  No fake timers or fake viewer counts.
- No invented reviews, ratings, safety certificates or age claims.

## Code and speed
- Server Components by default; client components only for interaction.
- `next/image` with sizes, fixed aspect ratios and WebP/AVIF. Lazy load below the fold.
- Reusable components, one tokens file, one `config/shop.ts` for name, phone, address, tagline.
- Targets on mobile: Lighthouse 90+ in all four scores, LCP under 2.5s, CLS under 0.1.

## Check after EVERY task (do not skip)
1. Re-read my request and this file. Did you do all of it?
2. Run lint, type check and build. Fix every error.
3. Open in the browser at 320, 390, 768 and 1440px. Take screenshots.
4. Check: no sideways scroll, one-line buttons, focus ring with Tab, text size, contrast, reduced motion.
5. Click every link and button. No dead ends.
6. Fix failures and check again.
7. Report: done, added, not done, needs my input. Never say something works if you did not test it.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
