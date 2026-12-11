import { useState } from 'react';
import { Navigate } from 'react-router-dom';
import ScrollToTop from '../components/ui/ScrollToTop';
import { getStaticProductPage } from '../data/productPages';
import ProductTabs, { type ProductTabId } from '../components/product/ProductTabs';
import BenefitsContent from '../components/product/BenefitsContent';
import RecipesContent from '../components/product/RecipesContent';
import TraceabilityContent from '../components/product/TraceabilityContent';
import QualityContent from '../components/product/QualityContent';
import ExploreProductsGrid from '../components/product/ExploreProductsGrid';

interface StaticProductLandingProps {
  /** URL slug identifying which configured landing page to render. */
  slug: string;
}

/**
 * Dedicated, print-ready product landing page.
 *
 * Rendered by the permanent `/product/{slug}/{code}` routes declared in
 * `App.tsx`. Every page shares the Moringa-style layout: a four-tab section
 * (Benefits, Recipes, Traceability, Quality) followed by an auto "Our
 * Products" explore grid. All content is driven by `src/data/productPages/`;
 * any section whose data is not yet filled renders a "coming soon" placeholder.
 */
const StaticProductLanding = ({ slug }: StaticProductLandingProps) => {
  const [activeTab, setActiveTab] = useState<ProductTabId>('benefits');

  const product = getStaticProductPage(slug);

  // Unknown slug should not happen (routes are explicit), but guard anyway.
  if (!product) {
    return <Navigate to="/products" replace />;
  }

  return (
    <>
      <ScrollToTop />
      <div className="pt-16 sm:pt-20 bg-beige-300 min-h-screen">
        {/* Tab Navigation */}
        <ProductTabs activeTab={activeTab} onSelect={setActiveTab} />

        {/* Tab Content */}
        <section className="py-12 sm:py-16 bg-gradient-to-br from-beige-400 to-beige-500">
          <div className="container-custom">
            {activeTab === 'benefits' && (
              <BenefitsContent productName={product.name} benefits={product.benefits} />
            )}
            {activeTab === 'recipes' && (
              <RecipesContent productName={product.name} recipes={product.recipes} />
            )}
            {activeTab === 'traceability' && (
              <TraceabilityContent productName={product.name} traceability={product.traceability} />
            )}
            {activeTab === 'quality' && (
              <QualityContent productName={product.name} quality={product.quality} />
            )}
          </div>
        </section>

        {/* Explore other products */}
        <ExploreProductsGrid currentSlug={product.slug} />
      </div>
    </>
  );
};

export default StaticProductLanding;
