/**
 * Tomato Powder — `/product/tomato/104`
 * -------------------------------------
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

const tomato: StaticProductPage = {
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

  // ---- TEAM-FILLED CONTENT (placeholders) ----
  benefits: { nutrients: [] },
  recipes: [],
  traceability: {},
  quality: { pdfUrl: null, report: null },
};

export default tomato;
