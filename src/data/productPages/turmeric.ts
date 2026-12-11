/**
 * Turmeric Powder — `/product/turmeric/105`
 * -----------------------------------------
 * NOT YET IN THE BACKEND CATALOGUE. Once Turmeric is created via the admin API
 * (Workstream D), set: productId, image, price, actualPrice, available = true.
 *
 * The four tab sections below are TEAM-FILLED (mirror `moringa.ts`):
 *  - benefits.intro / benefits.videoUrl / benefits.posterImage
 *  - benefits.nutrients[]  (label, abbrev, color, factor, comparedTo)
 *  - recipes[]             (category, title, image, ingredients[], instructions[])
 *  - traceability          (farmerName, village, area, farmerImage, sowingDate, processingDate)
 *  - quality.pdfUrl + quality.report (batch, parameters[])
 */
import type { StaticProductPage } from './types';

const turmeric: StaticProductPage = {
  slug: 'turmeric',
  code: '105',
  name: 'Turmeric Powder',
  description:
    'Natural turmeric powder — a traditional golden spice for everyday cooking and wellness recipes.',
  category: 'Herbs',
  productId: null, // TODO: set after admin-API create (Workstream D)
  image: null, // TODO: set hosted image URL
  price: null, // TODO
  actualPrice: null, // TODO
  available: false, // TODO: flip to true once in catalogue

  // ---- TEAM-FILLED CONTENT (placeholders) ----
  benefits: { nutrients: [] },
  recipes: [],
  traceability: {},
  quality: { pdfUrl: null, report: null },
};

export default turmeric;
