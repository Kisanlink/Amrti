/**
 * Static Product Landing Pages — types
 * ------------------------------------
 * Shared type definitions for the data-driven product landing pages
 * (`/product/{slug}/{code}`) rendered by `src/pages/StaticProductLanding.tsx`.
 *
 * Every landing page — Moringa (101) and the newer products (102-106) — is
 * described by a single `StaticProductPage` object. The renderer reads this
 * data and builds the four Moringa-style tabs (Benefits, Recipes,
 * Traceability, Quality) plus an auto "Explore other products" grid.
 *
 * Per-product content is supplied by the team. Any section whose data is
 * empty (`undefined` / `null` / empty array) is rendered as a tasteful
 * "Content coming soon" placeholder, so the UI is always complete even before
 * the content lands.
 */

/** Public site origin used to build the full, printable URLs. */
export const SITE_ORIGIN = 'https://amrti.com';

/** Base URL for product images hosted on Cloudflare R2. */
export const R2_BASE =
  'https://pub-42e16192aacd44e69c7165782661e5d6.r2.dev/product_images';

/**
 * One "Nutritional Power Comparison" card, e.g.
 * `{ label: 'Vitamin A', abbrev: 'A', factor: '2x more', comparedTo: 'than Carrots' }`.
 */
export interface NutrientComparison {
  /** Full nutrient name, e.g. "Vitamin A". */
  label: string;
  /** Short badge text, e.g. "A", "Ca", "Fe". */
  abbrev: string;
  /**
   * Tailwind colour family for the badge, e.g. "orange" | "blue" | "red"
   * | "yellow" | "purple" | "green". Defaults to "green" when omitted.
   */
  color?: string;
  /** The headline comparison, e.g. "2x more". */
  factor: string;
  /** The reference, e.g. "than Carrots". */
  comparedTo: string;
}

/** The "Benefits" tab content. */
export interface BenefitsContentData {
  /** Optional intro sentence shown under the heading. */
  intro?: string;
  /** Optional 9:16 benefits video (R2 mp4 URL). */
  videoUrl?: string | null;
  /** Optional poster image shown before the video loads. */
  posterImage?: string | null;
  /** Nutrient comparison cards. Empty = section hidden / placeholder. */
  nutrients: NutrientComparison[];
  /** Optional closing note under the comparison grid. */
  note?: string;
}

/** One recipe card. */
export interface RecipeItem {
  /** Grouping, e.g. "Beverages", "Food recipes". */
  category: string;
  title: string;
  /** Image URL (R2 or /public path). */
  image: string;
  ingredients: string[];
  instructions: string[];
}

/** The "Traceability" tab content. */
export interface TraceabilityData {
  farmerName?: string;
  village?: string;
  area?: string;
  /** Farmer photo URL. */
  farmerImage?: string | null;
  sowingDate?: string;
  processingDate?: string;
  /** Free text; falls back to a placeholder line when omitted. */
  fertigation?: string;
}

/** One row of the lab report's nutritional/safety parameters. */
export interface QualityParameter {
  name: string;
  value: string;
  unit: string;
  method: string;
}

/** The lab report shown in the "Quality" tab. */
export interface QualityReport {
  batchNumber: string;
  reportNumber: string;
  issueDate: string;
  reference: string;
  sample: string;
  manufacturingDate: string;
  lab: string;
  status: string;
  parameters: QualityParameter[];
}

/** The "Quality" tab content. */
export interface QualityData {
  /** Embedded + downloadable PDF (R2 or /public path). */
  pdfUrl?: string | null;
  /** Structured report metadata. Optional — the PDF alone can carry it. */
  report?: QualityReport | null;
}

export interface StaticProductPage {
  /** URL slug, e.g. "carrot" (the segment after `/product/`). */
  slug: string;
  /** Short permanent code in the URL, e.g. "102". */
  code: string;
  /** Display name. */
  name: string;
  /** Short marketing description. */
  description: string;
  /** Catalogue category. */
  category: string;
  /** Real backend product id, or null if the product is not yet in the catalogue. */
  productId: string | null;
  /** Primary product image URL, or null if unavailable. */
  image: string | null;
  /** Current price (INR), or null if unavailable. */
  price: number | null;
  /** Original/MRP price (INR), or null if unavailable. */
  actualPrice: number | null;
  /** Whether the product exists in the catalogue (controls the explore-card state). */
  available: boolean;

  // ---- Rich, Moringa-style tab content (team-supplied) ----
  /** Benefits tab. */
  benefits: BenefitsContentData;
  /** Recipes tab. Empty array = placeholder. */
  recipes: RecipeItem[];
  /** Traceability tab. */
  traceability: TraceabilityData;
  /** Quality tab. */
  quality: QualityData;
}

/** A convenience factory that fills the rich-content fields with safe empties. */
export const emptyRichContent = (): Pick<
  StaticProductPage,
  'benefits' | 'recipes' | 'traceability' | 'quality'
> => ({
  benefits: { nutrients: [] },
  recipes: [],
  traceability: {},
  quality: { pdfUrl: null, report: null },
});
