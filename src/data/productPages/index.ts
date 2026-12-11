/**
 * Static Product Landing Pages — registry
 * ---------------------------------------
 * Assembles every landing page into `STATIC_PRODUCT_PAGES` and exposes the
 * lookup / URL helpers consumed by the renderer (`StaticProductLanding.tsx`),
 * the auto explore grid (`ExploreProductsGrid.tsx`) and public-route detection
 * (`utils/publicRoutes.ts`).
 *
 * To add a product: create `./<slug>.ts` exporting a `StaticProductPage`,
 * import it here, and add it to the array. The wired React route still lives
 * in `src/App.tsx`.
 */
import type { StaticProductPage } from './types';
import { SITE_ORIGIN } from './types';

import moringa from './moringa';
import carrot from './carrot';
import beetroot from './beetroot';
import tomato from './tomato';
import turmeric from './turmeric';
import amla from './amla';

export type {
  StaticProductPage,
  NutrientComparison,
  BenefitsContentData,
  RecipeItem,
  TraceabilityData,
  QualityParameter,
  QualityReport,
  QualityData,
} from './types';
export { SITE_ORIGIN, R2_BASE } from './types';

/** All landing pages, Moringa first then packaging order (102-106). */
export const STATIC_PRODUCT_PAGES: StaticProductPage[] = [
  moringa,
  carrot,
  beetroot,
  tomato,
  turmeric,
  amla,
];

/** The route path for a landing page, e.g. "/product/carrot/102". */
export const getStaticProductPath = (p: StaticProductPage): string =>
  `/product/${p.slug}/${p.code}`;

/** The full, printable URL for a landing page. */
export const getStaticProductUrl = (p: StaticProductPage): string =>
  `${SITE_ORIGIN}${getStaticProductPath(p)}`;

/** Look up a landing page by its URL slug. */
export const getStaticProductPage = (
  slug: string | undefined,
): StaticProductPage | undefined =>
  STATIC_PRODUCT_PAGES.find((p) => p.slug === slug);

/** All landing page route paths (used by routing / public-route checks). */
export const STATIC_PRODUCT_PATHS: string[] =
  STATIC_PRODUCT_PAGES.map(getStaticProductPath);
