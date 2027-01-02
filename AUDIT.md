# Phase 1: Audit — ObsidianBoard (`blackboard-studio`)

**Date:** 2027-01-02  
**Audited URL:** `http://127.0.0.1:4188/`  
**Baseline Screenshots:** `_audit/before/mobile-360.png`, `_audit/before/tablet-768.png`, `_audit/before/desktop-1440.png`

## 1. Tech Stack & Bundle (Before)
- **Framework:** React `19.3.1` + TypeScript `~7.0.2` + Vite `8.4.0` + Tailwind CSS `4.3.5` + `lucide-react` `1.85.0` + `jspdf` `4.2.1`.
- **Production Bundle (Before):**
  - `dist/assets/index-*.js`: **`720.36 kB`** (`228.29 kB` gzip) — bloated by static `import { jsPDF } from 'jspdf'` in `src/utils/exportBoard.ts`!
  - `dist/assets/index-*.css`: `45.38 kB` (`8.96 kB` gzip).

## 2. Complete Feature & Storage Inventory (Must Preserve 100%)
- **Storage (DO NOT ALTER):**
  - IndexedDB: `obsidian_board_db`, v1, stores `boards` & `meta`
  - `localStorage` fallback: `obsidian_board_workspace_v1`
- **Features:** Infinite 2D pan/zoom canvas, drawing tools (pen, highlighter, eraser, shapes, curved arrows, laser pointer), color-coded rich-text note cards with checklist/heading/callout/code toolbar, multi-board sidebar, minimap & navigation HUD, 4 board themes (`pitch-black`, `chalkboard`, `deep-slate`, `light`), grid styles (dots, grid, ruled, none), PNG/PDF/JSON export & import, Return to Profiles Hub link in `TopBar.tsx`.

## 3. Baseline Lighthouse Scores & Core Web Vitals
| Category / Metric | Baseline | Target | Status |
|---|---|---|---|
| Performance | **64** | 90+ | **FAIL** |
| Accessibility | **91** | 95+ | **FAIL (`label`, `landmark-one-main`)** |
| Best Practices | **100** | 95+ | Pass |
| SEO | **91** | 95+ | **FAIL (`robots-txt`)** |
| FCP | `1.5 s` | < 1.8 s | Pass |
| LCP | **`3.8 s`** | < 2.5 s | **FAIL** |
| TBT | **`1,230 ms`** | < 200 ms | **FAIL** |
| CLS | `0` | < 0.1 | Pass |
| Console Errors | `0` | `0` | Pass |
