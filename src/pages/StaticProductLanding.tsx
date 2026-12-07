import { motion } from 'framer-motion';
import { ArrowLeft, ShoppingCart, Leaf, Award, Truck, Shield } from 'lucide-react';
import { Link, useNavigate, Navigate } from 'react-router-dom';
import { useState } from 'react';
import ScrollToTop from '../components/ui/ScrollToTop';
import { useNotification } from '../context/NotificationContext';
import CartService from '../services/cartService';
import { getStaticProductPage } from '../data/staticProductPages';

interface StaticProductLandingProps {
  /** URL slug identifying which configured landing page to render. */
  slug: string;
}

/**
 * Dedicated, print-ready product landing page.
 *
 * Rendered by the permanent `/product/{slug}/{code}` routes declared in
 * `App.tsx`. Content is driven by `src/data/staticProductPages.ts`. For
 * products that exist in the catalogue the page shows live pricing and
 * supports add-to-cart; products not yet in the catalogue are shown as
 * "Coming soon".
 */
const StaticProductLanding = ({ slug }: StaticProductLandingProps) => {
  const navigate = useNavigate();
  const { showNotification } = useNotification();
  const [quantity, setQuantity] = useState(1);
  const [isAddingToCart, setIsAddingToCart] = useState(false);

  const product = getStaticProductPage(slug);

  // Unknown slug should not happen (routes are explicit), but guard anyway.
  if (!product) {
    return <Navigate to="/products" replace />;
  }

  const hasDiscount =
    product.price !== null &&
    product.actualPrice !== null &&
    product.actualPrice > product.price;
  const discount = hasDiscount
    ? Math.round(
        ((product.actualPrice! - product.price!) / product.actualPrice!) * 100,
      )
    : 0;

  const handleAddToCart = () => {
    if (!product.available || !product.productId) return;
    setIsAddingToCart(true);
    try {
      CartService.addItem(product.productId, quantity);
      showNotification({
        type: 'success',
        message: `${product.name} added to cart successfully!`,
      });
    } catch (err) {
      showNotification({
        type: 'error',
        message: 'Failed to add item to cart',
      });
    } finally {
      setIsAddingToCart(false);
    }
  };

  const highlights = [
    { icon: Leaf, title: '100% Natural', text: 'No additives or preservatives' },
    { icon: Shield, title: 'Quality Assured', text: 'Carefully sourced and tested' },
    { icon: Truck, title: 'Free Shipping', text: 'On orders over ₹500' },
    { icon: Award, title: 'Premium Grade', text: 'Consistent, high-quality batches' },
  ];

  return (
    <>
      <ScrollToTop />
      <div className="pt-16 sm:pt-20 bg-beige-300 min-h-screen">
        {/* Hero / Product overview */}
        <section className="py-10 sm:py-16 bg-gradient-to-br from-beige-400 to-beige-500">
          <div className="container-custom">
            <button
              onClick={() => navigate('/products')}
              className="inline-flex items-center space-x-2 text-green-700 hover:text-green-800 font-semibold mb-6"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back to Products</span>
            </button>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
              {/* Image */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="bg-white rounded-2xl shadow-xl p-6 flex items-center justify-center min-h-[280px]"
              >
                {product.image ? (
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-auto object-contain max-h-[360px]"
                  />
                ) : (
                  <div className="text-center text-black-500">
                    <Leaf className="w-16 h-16 mx-auto mb-4 text-green-600" />
                    <p className="font-heading font-semibold text-black-700">
                      {product.name}
                    </p>
                    <p className="text-sm mt-1">Product imagery coming soon</p>
                  </div>
                )}
              </motion.div>

              {/* Details */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1 }}
              >
                <span className="inline-block px-3 py-1 rounded-full bg-green-100 text-green-800 text-xs font-semibold mb-4">
                  {product.category}
                </span>
                <h1 className="text-3xl sm:text-4xl lg:text-5xl font-heading font-bold text-black-900 mb-4">
                  {product.name}
                </h1>
                <p className="text-lg text-black-700 mb-6">{product.description}</p>

                {product.available ? (
                  <>
                    <div className="flex items-center space-x-3 mb-6">
                      <span className="text-3xl font-bold text-green-700">
                        ₹{product.price}
                      </span>
                      {hasDiscount && (
                        <>
                          <span className="text-lg text-black-500 line-through">
                            ₹{product.actualPrice}
                          </span>
                          <span className="px-2 py-1 rounded-full bg-red-600 text-white text-xs font-semibold">
                            {discount}% OFF
                          </span>
                        </>
                      )}
                    </div>

                    <div className="flex items-center space-x-4 mb-6">
                      <div className="flex items-center border border-beige-500 rounded-full overflow-hidden bg-white">
                        <button
                          onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                          className="px-4 py-2 text-black-700 hover:bg-beige-200"
                          aria-label="Decrease quantity"
                        >
                          −
                        </button>
                        <span className="px-4 py-2 font-semibold text-black-900">
                          {quantity}
                        </span>
                        <button
                          onClick={() => setQuantity((q) => q + 1)}
                          className="px-4 py-2 text-black-700 hover:bg-beige-200"
                          aria-label="Increase quantity"
                        >
                          +
                        </button>
                      </div>
                    </div>

                    <div className="flex flex-col sm:flex-row gap-3">
                      <button
                        onClick={handleAddToCart}
                        disabled={isAddingToCart}
                        className="inline-flex items-center justify-center space-x-2 px-6 py-3 bg-green-600 hover:bg-green-700 text-white-50 font-heading font-semibold rounded-full shadow-lg transition-all duration-300 disabled:opacity-50"
                      >
                        <ShoppingCart className="w-5 h-5" />
                        <span>{isAddingToCart ? 'Adding…' : 'Add to Cart'}</span>
                      </button>
                      {product.productId && (
                        <Link
                          to={`/product/${product.productId}`}
                          className="inline-flex items-center justify-center space-x-2 px-6 py-3 border border-green-600 text-green-700 hover:bg-green-600 hover:text-white-50 font-heading font-semibold rounded-full transition-all duration-300"
                        >
                          <span>View Full Details</span>
                        </Link>
                      )}
                    </div>
                  </>
                ) : (
                  <div className="inline-block px-5 py-3 rounded-full bg-beige-200 border border-beige-500 text-black-700 font-heading font-semibold">
                    Coming soon
                  </div>
                )}
              </motion.div>
            </div>
          </div>
        </section>

        {/* Highlights */}
        <section className="py-12 sm:py-16 bg-beige-200">
          <div className="container-custom">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
              {highlights.map((h) => {
                const Icon = h.icon;
                return (
                  <div
                    key={h.title}
                    className="bg-white rounded-xl p-5 shadow-md text-center"
                  >
                    <div className="w-12 h-12 mx-auto mb-3 rounded-full bg-green-100 flex items-center justify-center">
                      <Icon className="w-6 h-6 text-green-700" />
                    </div>
                    <h3 className="font-heading font-bold text-black-900 mb-1">
                      {h.title}
                    </h3>
                    <p className="text-sm text-black-600">{h.text}</p>
                  </div>
                );
              })}
            </div>

            <div className="text-center mt-10">
              <Link
                to="/products"
                className="inline-flex items-center space-x-2 px-6 py-3 bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800 text-white-50 font-heading font-semibold rounded-full shadow-lg transition-all duration-300"
              >
                <span>View All Products</span>
                <ArrowLeft className="w-4 h-4 rotate-180" />
              </Link>
            </div>
          </div>
        </section>
      </div>
    </>
  );
};

export default StaticProductLanding;
