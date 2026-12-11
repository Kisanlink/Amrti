import { motion } from 'framer-motion';
import { ArrowLeft, Leaf } from 'lucide-react';
import { Link } from 'react-router-dom';
import {
  STATIC_PRODUCT_PAGES,
  getStaticProductPath,
  type StaticProductPage,
} from '../../data/productPages';

/**
 * "Our Products" cross-sell grid. Automatically lists every OTHER landing
 * product with its correct image and a working link to its
 * `/product/{slug}/{code}` page — replacing the former hardcoded grid whose
 * links were broken.
 */
const ProductCard = ({ product, delay }: { product: StaticProductPage; delay: number }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.6, delay }}
    className="bg-beige-300/80 backdrop-blur-sm border border-beige-400/50 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300"
  >
    <div className="p-6">
      {product.image ? (
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-auto object-contain max-h-[200px] sm:max-h-[250px] md:max-h-[300px] min-h-[150px] sm:min-h-[180px] md:min-h-[200px]"
        />
      ) : (
        <div className="w-full flex items-center justify-center bg-beige-200 rounded-lg min-h-[150px] sm:min-h-[180px] md:min-h-[200px] max-h-[300px]">
          <Leaf className="w-12 h-12 text-green-600/60" />
        </div>
      )}
      <h3 className="text-xl font-heading font-bold text-black-900 mb-2 mt-4">{product.name}</h3>
      <p className="text-black-700 mb-4 line-clamp-2">{product.description}</p>
      <Link
        to={getStaticProductPath(product)}
        className="inline-flex items-center space-x-2 text-green-600 hover:text-green-700 font-semibold transition-colors"
      >
        <span>View Details</span>
        <ArrowLeft className="w-4 h-4 rotate-180" />
      </Link>
    </div>
  </motion.div>
);

const ExploreProductsGrid = ({ currentSlug }: { currentSlug: string }) => {
  const others = STATIC_PRODUCT_PAGES.filter((p) => p.slug !== currentSlug);

  return (
    <section className="py-12 sm:py-16 bg-beige-200">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-8 sm:mb-12"
        >
          <h2 className="text-3xl sm:text-4xl font-heading font-bold text-black-900 mb-4">
            Our{' '}
            <span className="bg-gradient-to-r from-green-600 to-green-800 bg-clip-text text-transparent">
              Products
            </span>
          </h2>
          <p className="text-lg text-black-700 max-w-2xl mx-auto">
            Discover our complete range of premium natural products
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {others.map((product, index) => (
            <ProductCard key={product.slug} product={product} delay={0.1 + index * 0.1} />
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-center mt-8 sm:mt-12"
        >
          <Link
            to="/products"
            className="inline-flex items-center space-x-2 px-6 py-3 bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800 text-white-50 font-heading font-semibold rounded-full shadow-lg hover:shadow-xl transition-all duration-300"
          >
            <span>View All Products</span>
            <ArrowLeft className="w-4 h-4 rotate-180" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
};

export default ExploreProductsGrid;
