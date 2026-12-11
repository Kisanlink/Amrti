/**
 * Moringa Powder — `/product/moringa/101`
 * ---------------------------------------
 * Fully populated reference entry. All content migrated verbatim from the
 * former hardcoded `src/pages/MoringaProduct.tsx`. Use this file as the
 * worked example when filling in the other products.
 */
import type { StaticProductPage } from './types';
import { R2_BASE } from './types';

const moringa: StaticProductPage = {
  slug: 'moringa',
  code: '101',
  name: 'Moringa Powder',
  description:
    'Nutrient-rich moringa powder packed with vitamins, minerals, and antioxidants for overall wellness',
  category: 'Natural Powders',
  productId: 'PROD00000004',
  image: '/products/pouch front mockup.jpg',
  price: 299,
  actualPrice: 399,
  available: true,

  benefits: {
    intro: 'Discover the incredible health benefits of our premium Moringa powder',
    videoUrl: `${R2_BASE}/Moringa/moringa%20new%20video.mp4`,
    posterImage: '/products/pouch front mockup.jpg',
    nutrients: [
      { label: 'Vitamin A', abbrev: 'A', color: 'orange', factor: '2x more', comparedTo: 'than Carrots' },
      { label: 'Vitamin C', abbrev: 'C', color: 'orange', factor: '4x more', comparedTo: 'than Oranges' },
      { label: 'Calcium', abbrev: 'Ca', color: 'blue', factor: '17x more', comparedTo: 'than Milk' },
      { label: 'Iron', abbrev: 'Fe', color: 'red', factor: '10x more', comparedTo: 'than Spinach' },
      { label: 'Potassium', abbrev: 'K', color: 'yellow', factor: '3x more', comparedTo: 'than Banana' },
      { label: 'Protein', abbrev: 'P', color: 'purple', factor: '3x more', comparedTo: 'than Yogurt' },
      { label: 'Fiber', abbrev: 'F', color: 'green', factor: '2x more', comparedTo: 'than Oats' },
    ],
    note:
      'Moringa powder contains significantly higher amounts of essential nutrients compared to commonly known superfoods, making it one of the most nutrient-dense foods on the planet.',
  },

  recipes: [
    {
      category: 'Easy to use',
      title: 'Moringa Lemon Water',
      image: '/Recipes/858e8280-fe49-4fa4-a7d1-bdd824d32234-2026-10-07.png',
      ingredients: ['1 glass of hot water', 'juice of half a lemon', "1 tsp Amrti's Moringa powder"],
      instructions: [
        'Add the lemon juice and Moringa powder to a mug.',
        'Pour over hot water and stir until combined.',
        'Enjoy!',
      ],
    },
    {
      category: 'Beverages',
      title: 'Moringa Iced Tea',
      image: '/Recipes/60021a9f-5b3d-45ce-9890-6aa7eb30c1e0-2026-10-07.png',
      ingredients: ["Amrit's Moringa powder", 'Warm water', 'Lemon slices', 'Ginger', 'Honey'],
      instructions: [
        "Mix Amrti's moringa powder with warm water and let it steep for flavour.",
        'Add lemon slices and ginger halfway through steeping.',
        'Sweeten with honey.',
        'Pour over ice cubes and garnish with a lemon slice and mint leaves.',
        'Enjoy it!',
      ],
    },
    {
      category: 'Beverages',
      title: 'Moringa Tea',
      image: '/Recipes/tea moringa.jpg',
      ingredients: ["Amrit's Moringa Powder", 'Lemon', 'Honey'],
      instructions: [
        'Heat water until warm (not boiling).',
        "Add Amrti's moringa powder and steep for desired strength.",
        'Strain tea, add lemon slices, and sweeten with honey to taste.',
      ],
    },
    {
      category: 'Blends and smoothies',
      title: 'Moringa leaf Almond Smoothie',
      image: '/Recipes/b95a154d-2f86-4725-a74f-286849553611-2026-10-07.png',
      ingredients: [
        "50 grams dry moringa leaves or Amrti's moringa powder",
        '250 ml soya milk',
        '10 soaked almonds',
        '10 ml honey',
      ],
      instructions: [
        'Soak the moringa leaves in water for 15 minutes.',
        'Blend all ingredients well in an electric blender.',
        'Serve cold.',
      ],
    },
    {
      category: 'Blends and smoothies',
      title: 'Moringa Leaf Banana Smoothie',
      image: '/Recipes/moringa smoothie.jpg',
      ingredients: [
        "50g dry Amrti's moringa powder",
        '1 banana, peeled and chopped',
        '1 cup milk (dairy or plant-based)',
        '2 teaspoons honey',
      ],
      instructions: [
        'Blend moringa powder, chopped banana, milk, and honey together until smooth.',
        'Serve cold.',
      ],
    },
    {
      category: 'Food recipes',
      title: 'Moringa Avocado Toast',
      image: '/Recipes/10ed7bd5-9911-4ec5-a897-30dfd2675ced-2026-10-07.png',
      ingredients: [
        '2 slices of bread (your choice), toasted',
        '1/2 avocado',
        "1/2-1 teaspoon Amrti's moringa powder",
        'Squeeze of lemon juice',
        'Pinch of salt',
        'Pinch of black pepper',
        'Pinch of chilli flakes (optional)',
        '1 teaspoon nutritional yeast (optional)',
      ],
      instructions: [
        "In a bowl, mash the avocado with Amrti's moringa powder, lemon juice, salt, and pepper.",
        'Spread the avocado mixture evenly on the toasted bread slices.',
        'Sprinkle with chilli flakes and nutritional yeast, if desired.',
        'Enjoy your nutritious and flavorful Moringa Avocado Toast!',
      ],
    },
    {
      category: 'Food recipes',
      title: 'Moringa Uttapam',
      image: '/Recipes/dosa moringa.jpg',
      ingredients: [
        "Batter: 1/2 cup semolina (sooji), 1/4 cup oats powder, 1/4 cup rice flour, 1/2 cup curd, Salt, 1/2 tbsp lemon juice, 2 tsp Amrti's moringa powder, 1 tbsp coconut crush",
        'Topping: 2 tbsp each finely chopped onion, tomato, capsicum, 1 chopped green chilli, 2 tbsp chopped green coriander, 1 tbsp grated cheese, 1 tsp oil for frying',
      ],
      instructions: [
        'Mix batter ingredients to make a dosa-like consistency. Rest for 15-20 mins.',
        'Heat a nonstick pan, pour batter, sprinkle oil, add veggies, and cover to steam.',
        'Flip, cook for 2 mins, then add cheese. Cover until melted.',
        'Serve hot with chutney.',
      ],
    },
    {
      category: 'Food recipes',
      title: 'Moringa Leaf Chutney Rice',
      image: '/Recipes/d9e6a3c5-927a-4667-9325-5e11aa1ceda4-2026-10-07.png',
      ingredients: [
        "100g Amrti's moringa powder",
        '50ml coconut oil',
        '10g roasted chana dal',
        '10g ginger',
        '20g shallots',
        '10g curry leaves',
        '5g dry red chilli',
        '20g grated coconut',
        '100g basmati rice',
        '2g mustard seeds',
        'Salt and black pepper to taste',
      ],
      instructions: [
        'Boil rice and let it cool.',
        "Grind Amrti's moringa powder, shallots, ginger, grated coconut, half the curry leaves, and salt into a paste.",
        'Heat coconut oil in a pan. Add mustard seeds, red chilli, and remaining curry leaves, and let them crackle.',
        'Add the ground chutney paste and sauté well.',
        'Mix in the boiled rice and season with salt and black pepper.',
      ],
    },
  ],

  traceability: {
    farmerName: 'Ramana Rao Verdeneni',
    village: 'Domakonda, Telangana',
    area: '5 Acre',
    farmerImage: '/farmer.jpg',
    sowingDate: '4th December 2025',
    processingDate: '25th October 2026',
    // fertigation left undefined -> renderer shows the standard placeholder line
  },

  quality: {
    pdfUrl: '/Test_report.pdf',
    report: {
      batchNumber: '103',
      reportNumber: '001:NL:24:08:03873 R',
      issueDate: '28-Aug-2024',
      reference: 'EQNX:001:NL:24:08:03873/A R',
      sample: 'Moringa Powder',
      manufacturingDate: '01-Aug-2024',
      lab: 'EQUINOX LABS',
      status: 'Passed',
      parameters: [
        { name: 'Energy', value: '375.20', unit: 'Kcal/100g', method: 'SOP-CHM-29-00' },
        { name: 'Carbohydrate', value: '49.80', unit: 'g/100g', method: 'SOP-CHM-28-00' },
        { name: 'Protein', value: '23.85', unit: 'g/100g', method: 'SOP-CHM-90-01' },
        { name: 'Added Sugar', value: '<1.0', unit: 'g/100g', method: 'SOP-CHM-139-00' },
        { name: 'Total Sugar', value: '<2.0', unit: 'g/100g', method: 'SOP-CHM-123-00' },
        { name: 'Total Fat', value: '9.12', unit: 'g/100g', method: 'SOP-CHM-100-01' },
        { name: 'Sodium', value: '172.45', unit: 'mg/100g', method: 'SOP-CHM-27-01 (Part A)' },
      ],
    },
  },
};

export default moringa;
