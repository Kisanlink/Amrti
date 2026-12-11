import { motion } from 'framer-motion';
import type { RecipeItem } from '../../data/productPages';
import SectionPlaceholder from './SectionPlaceholder';

/**
 * Recipes tab — category-grouped recipe cards. Lifted from the former
 * `MoringaProduct.tsx` and made data-driven.
 */
const RecipesContent = ({
  productName,
  recipes,
}: {
  productName: string;
  recipes: RecipeItem[];
}) => {
  const categories = [...new Set(recipes.map((r) => r.category))];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="max-w-6xl mx-auto"
    >
      <div className="text-center mb-12">
        <h2 className="text-3xl sm:text-4xl font-heading font-bold text-black-900 mb-4">
          {productName}{' '}
          <span className="bg-gradient-to-r from-green-600 to-green-800 bg-clip-text text-transparent">
            Recipes
          </span>
        </h2>
        <p className="text-lg text-black-700">
          Discover delicious and nutritious ways to incorporate {productName} into your daily routine
        </p>
      </div>

      {recipes.length === 0 && (
        <SectionPlaceholder message="Recipes for this product are coming soon." />
      )}

      {categories.map((category) => (
        <div key={category} className="mb-12">
          <h3 className="text-2xl font-heading font-bold text-black-900 mb-6 text-center">
            {category}
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {recipes
              .filter((recipe) => recipe.category === category)
              .map((recipe, index) => (
                <motion.div
                  key={`${recipe.title}-${index}`}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className="bg-beige-300/80 backdrop-blur-sm border border-beige-400/50 rounded-2xl p-6 shadow-xl"
                >
                  <div className="mb-4">
                    <img
                      src={recipe.image}
                      alt={recipe.title}
                      className="w-full h-48 object-cover rounded-lg shadow-md"
                    />
                  </div>

                  <h4 className="text-lg font-heading font-bold text-black-900 mb-4">
                    {recipe.title}
                  </h4>

                  <div className="space-y-4">
                    <div>
                      <h5 className="font-semibold text-black-900 mb-2">Ingredients:</h5>
                      <ul className="space-y-1">
                        {recipe.ingredients.map((ingredient, idx) => (
                          <li key={idx} className="text-sm text-black-700 flex items-start">
                            <span className="w-1.5 h-1.5 bg-green-600 rounded-full mt-2 mr-2 flex-shrink-0"></span>
                            {ingredient}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div>
                      <h5 className="font-semibold text-black-900 mb-2">Instructions:</h5>
                      <ol className="space-y-1">
                        {recipe.instructions.map((instruction, idx) => (
                          <li key={idx} className="text-sm text-black-700 flex items-start">
                            <span className="w-5 h-5 bg-green-600 text-white text-xs rounded-full flex items-center justify-center mr-2 flex-shrink-0">
                              {idx + 1}
                            </span>
                            {instruction}
                          </li>
                        ))}
                      </ol>
                    </div>
                  </div>
                </motion.div>
              ))}
          </div>
        </div>
      ))}
    </motion.div>
  );
};

export default RecipesContent;
