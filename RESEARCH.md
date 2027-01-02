# Phase 2: Research — ObsidianBoard (`blackboard-studio`)

**Date:** 2027-01-02  
**Guided by:** `Web-App-Builder-Skills` (`01-UI-UX-Design/frontend-design`, `03-Website-Frontend-Builder/performance-optimization`) + `design-contract.md`.

## 1. Visual Craft & Subject-Grounded Identity
- Per `Web-App-Builder-Skills/01-UI-UX-Design/frontend-design`: ground the design in the physical materials of the subject matter — an **Atelier Slate Chalkboard & Drafting Studio** — rather than generic `#60a5fa` sky-blue SaaS defaults.
- **Atelier Slate & Drafting Chalk-Gold Identity:**
  - Deep Mineral Slate-Blackboard (`#0f1412`) with crisp smoked-slate HUD surfaces (`rgba(17, 22, 20, 0.88)`), warm chalk-white ink (`#f1f5f2`), and **Drafting Chalk-Gold** (`#eab308` / `#facc15` with `#0f1412` ink > 10:1 AAA contrast).
  - **Light Mode (Drafting Vellum):** Warm Architectural Vellum (`#f4f2ec`), Frosted Drafting Paper HUD (`rgba(255, 255, 255, 0.92)`), Charcoal Ink (`#181c1a`), and Burnished Drafting Ochre (`#b45309`).

## 2. Performance Bottleneck Diagnosis (Measure → Identify → Fix)
Per `Web-App-Builder-Skills/03-Website-Frontend-Builder/performance-optimization`:
- **Root Cause #1 (`720.36 kB` JS / `LCP 3.8 s` / `TBT 1,230 ms`):** `src/utils/exportBoard.ts` statically imports `jsPDF` (`jspdf` + `html2canvas` + `dompurify`), forcing the browser to parse ~400 kB of PDF export code on initial page load! Converting `exportBoardAsPDF` to `const { jsPDF } = await import('jspdf')` moves `jspdf` completely off the critical path.
- **Root Cause #2 (Render-blocking fonts):** `index.html` loads 3 Google Fonts families synchronously; switching to `display=optional` + async `media="print"` swap eliminates render-blocking delay.
- **Root Cause #3 (Dead CSS):** Unused Vite starter `src/App.css` and duplicate stacked polish blocks in `src/index.css` can be cleaned up cleanly.

## 3. Accessibility & SEO Fixes
- Add `<main>` landmark wrapping the infinite canvas workspace (`landmark-one-main`).
- Add explicit `aria-label` to unlabeled form `<input>` elements (`label` audit).
- Add `public/robots.txt`, `public/sitemap.xml`, `public/og-card.svg`, `canonical`, `og:image`, `mobile-web-app-capable`, and hardened HSTS + `Permissions-Policy` + immutable `/assets/*` headers in `vercel.json`.
