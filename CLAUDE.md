# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Stack

Next.js 16 (App Router, Turbopack) + React 19 + TypeScript. No CSS framework — styling is plain inline React
style objects plus a handful of hover-state utility classes in `src/app/globals.css`, matching the original
design spec's inline-style-heavy markup closely.

## Commands

- `npm run dev` — start the dev server (Turbopack) at http://localhost:3000
- `npm run build` — production build; also runs the TypeScript check
- `npm run start` — serve the production build
- `npm run lint` — ESLint (flat config in `eslint.config.mjs`)
- `npm test` — vitest suite (Sitedesk client and blog helpers).

Node/npm are managed via `nvm` on this machine — `nvm.sh` must be sourced (`export NVM_DIR="$HOME/.nvm"; . "$NVM_DIR/nvm.sh"`)
before `node`/`npm` resolve in a fresh non-interactive shell, since `~/.zshrc`'s nvm init only runs for interactive shells.

## Architecture

### Page structure
Routes are server components composing sections with a shared `Header` (takes `current` for the active nav item)
and `Footer`:
- `/` (`src/app/page.tsx`) — `Hero`, `Proof`, `Services`, `About` (teaser), `Testimonials`, `ContactBand`
  from `src/components/sections/`.
- `/about` (`src/app/about/page.tsx`) — `AboutHero`, `Timeline`, `Principals`,
  `AboutCta` from `src/components/about/`.
- `/about-legal` (`src/app/about-legal/page.tsx`) — `LegalCell`, `AboutCta`.
- `/services` (`src/app/services/page.tsx`) — `Services`, `ContactBand`.
- `/blog` and `/blog/[slug]` (`src/app/blog/`) — "Insights" notes, written in Sitedesk and read from it on every
  request (`src/lib/sitedesk.ts`, server-side only), framed by `components/blog/BlogShell.tsx`. Needs
  `SITEDESK_URL` and `SITEDESK_READ_TOKEN` in Vercel; without them the page says the notes can't be loaded.
  Published notes are added to `sitemap.xml` and `/sitemap` automatically. `npm test` runs the vitest suite.
- `/contact` (`src/app/contact/page.tsx`) — `Contact`, the only `"use client"` section: details, office map
  and the Forminit enquiry form (form id in `Contact.tsx`; the SDK script loads in `layout.tsx`).
- `/thank-you` — Forminit's post-submit redirect target (`noindex`, disallowed in robots.txt).
- `/sitemap` (`src/app/sitemap/page.tsx`) — human-readable HTML sitemap.

### SEO files
`src/lib/site.ts` holds `SITE_URL` (the canonical origin, `https://www.ynlrealtors.in`) and the `pages` list.
That list drives both `src/app/sitemap.ts` (→ `/sitemap.xml`) and the HTML sitemap, so add any new page there.
`src/app/robots.ts` generates `/robots.txt`. `layout.tsx` sets `metadataBase` from `SITE_URL`; each page sets
its own `alternates.canonical`.

### Styling conventions
- Brand tokens (colours, `SERIF` font stack, label/heading/button style helpers, `sectionPad`) live in
  `src/components/tokens.ts` — use them instead of new hex literals. Small labels on light grounds use
  `BRONZE`, not `GOLD` (gold fails contrast there).
- Inline styles can't carry media queries, so `globals.css` has a few responsive layout primitives:
  `.wrap` (side gutters), `.split` (two-column grid; `--cols`, `--gap`, `--gap-sm`), `.ledger-row`,
  `.ruled-cols` (hairline-divided columns; `--n`, `--rule`), `.offset-down`, `.hide-sm`. All collapse at
  900px, except `.hide-sm`/`.show-sm` (the header's desktop links vs menu button), which switch at 1100px
  because five links plus the button don't fit on one line below ~1040px. Set their CSS variables from inline style as `["--cols" as string]: "…"`.

### Hero (`src/components/sections/Hero.tsx`)
Static two-column hero: headline, CTAs and a fact row beside a "Sheet 01" map figure — the Faridabad map PNG
`sections/faridabad_midnight_blue_20260927_232621.png`, also used on the contact page. No WebGL or JS animation. An earlier
version rendered a Three.js/React Three Fiber scene here; it and the `three`/`@react-three/*` dependencies were removed.

### Design assets
- `public/assets/ynl-logo-mark.png` — the only real image asset; pulled from the `claude_design` project
  ("Interactive realty homepage design", project id `9a443efa-2ebf-4c8a-9c5a-a033e843e5b0`) via the DesignSync
  MCP. The favicon set (`src/app/favicon.ico`, `icon.png`, `apple-icon.png`) is the logo's "Y" monogram cropped
  from that file, in gold on an `INK` tile. Team portraits are real photos in `public/assets/` (founder and Legal Cell
  head), used in `sections/About.tsx` and `about/Principals.tsx`. The office map in `Contact.tsx`
  is the Faridabad map PNG (`sections/faridabad_midnight_blue_20260927_232621.png`).
- Fonts (Cormorant Garamond, Jost) are loaded via `next/font/google` in `src/app/layout.tsx` as CSS variables
  (`--font-cormorant`, `--font-jost`); reference them as `var(--font-cormorant), Georgia, serif` etc. in style
  objects rather than adding new `<link>` tags.

### Provenance
The current design comes from the "YNL Realtors Website" design canvas on claude.ai
(https://claude.ai/artifact/21iWKS5Rv6F3ZSrVrjfTEk): brand foundations, home, about, contact and mobile boards.
The site was originally scaffolded from a `claude_design` MCP project (`YNL Realtors Homepage.dc.html`), which
no longer reflects the current layout.
