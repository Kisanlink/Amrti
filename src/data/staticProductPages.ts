/**
 * Static Product Landing Pages
 * ----------------------------
 * This module has moved to `./productPages/` (one file per product + a
 * registry), so per-product content can be edited independently. This file is
 * kept as a thin re-export for backward compatibility with existing imports
 * (`src/pages/StaticProductLanding.tsx`, `src/utils/publicRoutes.ts`, etc.).
 *
 * Prefer importing from `../data/productPages` in new code.
 */
export * from './productPages';
