/**
 * Beetroot Powder — `/product/beetroot/103`
 * -----------------------------------------
 * Catalogue fields are live. The four tab sections below are TEAM-FILLED.
 * Until filled, each tab shows a "Content coming soon" placeholder.
 *
 * TO COMPLETE (mirror `moringa.ts`):
 *  - benefits.intro / benefits.videoUrl / benefits.posterImage
 *  - benefits.nutrients[]  (label, abbrev, color, factor, comparedTo)
 *  - recipes[]             (category, title, image, ingredients[], instructions[])
 *  - traceability          (farmerName, village, area, farmerImage, sowingDate, processingDate)
 *  - quality.pdfUrl + quality.report (batch, parameters[])
 */
import type { StaticProductPage } from './types';
import { R2_BASE } from './types';

const beetroot: StaticProductPage = {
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

  // ---- TEAM-FILLED CONTENT (placeholders) ----
  benefits: { nutrients: [] },
  recipes: [],
  traceability: {},
  quality: { pdfUrl: null, report: null },
};

export default beetroot;
