# Phase 3: Plan — ObsidianBoard (`blackboard-studio`)

**Date:** 2027-01-02  
**Branch Strategy:** Backup on `backup-before-redesign`, build on `redesign-2027`.

## 1. Prioritized Upgrades
1. **Dynamic `jsPDF` Code Splitting (`src/utils/exportBoard.ts`):** Convert `import { jsPDF } from 'jspdf'` to dynamic `await import('jspdf')` inside `exportBoardAsPDF` (slashing ~400 kB from initial JS bundle and fixing `LCP 3.8 s` & `TBT 1,230 ms`).
2. **Full Visual Redesign — Atelier Slate Chalkboard & Drafting Chalk-Gold (`src/index.css`, `src/constants/themes.ts`, `index.html`):**
   - Replace generic `#5290ff` / `#60a5fa` blue accent with **Drafting Chalk-Gold** (`#eab308` / `#facc15` with `#0f1412` ink) and deep mineral slate-charcoal HUD surfaces (`#0f1412` / `rgba(17, 22, 20, 0.88)`), plus Drafting Vellum light mode (`#f4f2ec`).
   - Consolidate duplicate stacked polish CSS layers in `src/index.css`.
3. **Accessibility Fixes (`src/App.tsx`, `src/components/*`):**
   - Wrap the canvas workspace in a semantic `<main>` landmark (`landmark-one-main`).
   - Add explicit `aria-label` to every unlabeled form input (`label` audit → A11y `100`).
4. **Non-Blocking Fonts, SEO & Security (`index.html`, `public/robots.txt`, `public/sitemap.xml`, `public/og-card.svg`, `vercel.json`):**
   - Async `display=optional` Google Fonts, `robots.txt`, `sitemap.xml`, `og-card.svg`, `canonical`, `og:image`, `mobile-web-app-capable`, HSTS, `Permissions-Policy`, immutable `/assets/*` cache.

## 2. Preservation Guarantee
- Zero changes to IndexedDB (`obsidian_board_db`, v1, `boards` & `meta`), `localStorage` fallback (`obsidian_board_workspace_v1`), drawing engine, note card rich editor, or PNG/PDF/JSON export formats.
