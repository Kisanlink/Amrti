/**
 * Carrot Powder — `/product/carrot/102`
 * -------------------------------------
 * NOT YET IN THE BACKEND CATALOGUE. Once Carrot is created via the admin API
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

const carrot: StaticProductPage = {
  slug: 'carrot',
  code: '102',
  name: 'Carrot Powder',
  description:
    'Natural carrot powder made from dried carrots — a convenient way to add carrot to drinks, foods and recipes.',
  category: 'Superfoods',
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

export default carrot;
