/**
 * Static Product Landing Pages
 * ----------------------------
 * Configuration for the dedicated, print-ready product landing pages.
 *
 * These mirror the existing Moringa landing page convention
 * (`/product/moringa/101` -> a dedicated static route + page). Each entry
 * defines a permanent URL of the form `/product/{slug}/{code}` that is wired
 * up as an explicit route in `src/App.tsx` and rendered by
 * `src/pages/StaticProductLanding.tsx`.
 *
 * The `code` after the slug follows Moringa's example (`101`) and continues
 * the sequence (102-106). It is a short, permanent label for the URL and is
 * intentionally independent of the backend product id (Moringa's own id is
 * `PROD00000004`, not `101`).
 *
 * `productId` links the page to the real catalogue product where one exists,
 * so the page can show live data and support add-to-cart. Products that are
 * not yet in the catalogue (Carrot, Turmeric) have `productId: null` and are
 * shown as "Coming soon".
 */

/** Public site origin used to build the full, printable URLs. */
export const SITE_ORIGIN = 'https://amrti.com';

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
  /** Whether the product can currently be purchased (exists in catalogue). */
  available: boolean;
}

const R2_BASE =
  'https://pub-42e16192aacd44e69c7165782661e5d6.r2.dev/product_images';

/**
 * The five new product landing pages, in the order requested for packaging.
 * Data for existing products is sourced from the live catalogue
 * (https://api.amrti.com/api/v1/products).
 */
export const STATIC_PRODUCT_PAGES: StaticProductPage[] = [
  {
    slug: 'carrot',
    code: '102',
    name: 'Carrot Powder',
    description:
      'Natural carrot powder made from dried carrots — a convenient way to add carrot to drinks, foods and recipes.',
    category: 'Superfoods',
    productId: null,
    image: null,
    price: null,
    actualPrice: null,
    available: false,
  },
  {
    slug: 'beetroot',
    code: '103',
    name: 'Beetroot Powder',
    description:
      'Nitrate-rich beetroot powder for improved blood flow, energy, and athletic performance',
    category: 'Superfoods',
    productId: 'PROD00000006',
    image: `${R2_BASE}/Beetroot/web%20beetroot%20powder.jpg`,
    price: 269,
    actualPrice: 349,
    available: true,
  },
  {
    slug: 'tomato',
    code: '104',
    name: 'Tomato Powder',
    description:
      'Rich in lycopene and antioxidants, perfect for adding natural tomato flavor and nutrition to your meals',
    category: 'Superfoods',
    productId: 'PROD00000002',
    image: `${R2_BASE}/Tomato/web%20Tomato%20Powder.jpg`,
    price: 249,
    actualPrice: 329,
    available: true,
  },
  {
    slug: 'turmeric',
    code: '105',
    name: 'Turmeric Powder',
    description:
      'Natural turmeric powder — a traditional golden spice for everyday cooking and wellness recipes.',
    category: 'Herbs',
    productId: null,
    image: null,
    price: null,
    actualPrice: null,
    available: false,
  },
  {
    slug: 'amla',
    code: '106',
    name: 'Amla Powder',
    description:
      'Pure amla (Indian gooseberry) powder rich in Vitamin C and natural antioxidants for immunity boost.',
    category: 'Superfoods',
    productId: 'PROD00000005',
    image: `${R2_BASE}/Amla/web%20amla%20powder.jpg`,
    price: 95,
    actualPrice: 110,
    available: true,
  },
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
