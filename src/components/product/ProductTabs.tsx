import { Leaf, FileText, Users, Award } from 'lucide-react';

export type ProductTabId = 'benefits' | 'recipes' | 'traceability' | 'quality';

export const PRODUCT_TABS: { id: ProductTabId; label: string; icon: typeof Leaf }[] = [
  { id: 'benefits', label: 'Benefits', icon: Leaf },
  { id: 'recipes', label: 'Recipes', icon: FileText },
  { id: 'traceability', label: 'Traceability', icon: Users },
  { id: 'quality', label: 'Quality', icon: Award },
];

/**
 * The four-tab navigation bar, lifted verbatim from the former
 * `MoringaProduct.tsx` so every landing page shares the same look.
 */
const ProductTabs = ({
  activeTab,
  onSelect,
}: {
  activeTab: ProductTabId;
  onSelect: (id: ProductTabId) => void;
}) => (
  <section className="py-4 bg-beige-400">
    <div className="container-custom">
      <div className="grid grid-cols-4 gap-1 sm:gap-2 md:gap-4 max-w-4xl mx-auto w-full">
        {PRODUCT_TABS.map((tab) => {
          const Icon = tab.icon;
          return (
            <button
              key={tab.id}
              onClick={() => onSelect(tab.id)}
              className={`flex flex-col sm:flex-row items-center justify-center space-y-1 sm:space-y-0 sm:space-x-1 md:space-x-2 p-1.5 sm:px-4 sm:py-2 md:px-6 md:py-3 rounded-xl sm:rounded-full font-heading font-semibold transition-all duration-300 text-[10px] sm:text-sm md:text-base w-full ${
                activeTab === tab.id
                  ? 'bg-green-600 text-white-50 shadow-lg'
                  : 'bg-beige-300/80 text-black-700 hover:bg-green-600 hover:text-white-50'
              }`}
            >
              <Icon className="w-4 h-4 sm:w-4 sm:h-4 md:w-5 md:h-5 flex-shrink-0" />
              <span className="text-center sm:text-left leading-tight">{tab.label}</span>
            </button>
          );
        })}
      </div>
    </div>
  </section>
);

export default ProductTabs;
