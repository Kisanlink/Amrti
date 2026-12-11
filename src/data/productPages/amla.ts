/**
 * Amla Powder — `/product/amla/106`
 * ---------------------------------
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

const amla: StaticProductPage = {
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

  // ---- TEAM-FILLED CONTENT (placeholders) ----
  benefits: { nutrients: [] },
  recipes: [],
  traceability: {},
  quality: { pdfUrl: null, report: null },
};

export default amla;
