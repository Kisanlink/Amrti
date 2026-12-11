import { motion } from 'framer-motion';
import { useState } from 'react';
import type { BenefitsContentData } from '../../data/productPages';
import SectionPlaceholder from './SectionPlaceholder';

/**
 * Benefits tab — optional 9:16 video + "Nutritional Power Comparison" cards.
 * Lifted from the former `MoringaProduct.tsx` and made data-driven.
 */

// Static class pairs so Tailwind keeps them (no dynamic `bg-${color}-100`).
const COLOR_MAP: Record<string, { bg: string; text: string }> = {
  orange: { bg: 'bg-orange-100', text: 'text-orange-600' },
  blue: { bg: 'bg-blue-100', text: 'text-blue-600' },
  red: { bg: 'bg-red-100', text: 'text-red-600' },
  yellow: { bg: 'bg-yellow-100', text: 'text-yellow-600' },
  purple: { bg: 'bg-purple-100', text: 'text-purple-600' },
  green: { bg: 'bg-green-100', text: 'text-green-600' },
};

const NutrientCard = ({
  label,
  abbrev,
  color,
  factor,
  comparedTo,
}: {
  label: string;
  abbrev: string;
  color?: string;
  factor: string;
  comparedTo: string;
}) => {
  const c = COLOR_MAP[color ?? 'green'] ?? COLOR_MAP.green;
  return (
    <div className="flex items-center justify-between p-4 bg-white rounded-lg shadow-sm">
      <div className="flex items-center space-x-3">
        <div className={`w-10 h-10 ${c.bg} rounded-full flex items-center justify-center`}>
          <span className={`${c.text} font-bold text-sm`}>{abbrev}</span>
        </div>
        <span className="font-semibold text-black-900">{label}</span>
      </div>
      <div className="text-right">
        <span className="text-green-600 font-bold text-lg">{factor}</span>
        <p className="text-xs text-gray-600">{comparedTo}</p>
      </div>
    </div>
  );
};

const BenefitsContent = ({
  productName,
  benefits,
}: {
  productName: string;
  benefits: BenefitsContentData;
}) => {
  const [isVideoLoaded, setIsVideoLoaded] = useState(false);
  const hasVideo = !!benefits.videoUrl;
  const hasNutrients = benefits.nutrients.length > 0;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="max-w-4xl mx-auto"
    >
      <div className="text-center mb-12">
        <h2 className="text-3xl sm:text-4xl font-heading font-bold text-black-900 mb-4">
          {productName}{' '}
          <span className="bg-gradient-to-r from-green-600 to-green-800 bg-clip-text text-transparent">
            Benefits
          </span>
        </h2>
        {benefits.intro && <p className="text-lg text-black-700">{benefits.intro}</p>}
      </div>

      {!hasVideo && !hasNutrients && (
        <SectionPlaceholder message="Benefits content for this product is coming soon." />
      )}

      {/* Benefits Video Section */}
      {hasVideo && (
        <div className="mb-12 text-center">
          <h3 className="text-2xl font-heading font-bold text-black-900 mb-6">
            Learn More About {productName} Benefits
          </h3>
          <div className="max-w-sm mx-auto">
            <div className="bg-beige-300/80 backdrop-blur-sm border border-beige-400/50 rounded-2xl p-6 shadow-xl">
              <div className="aspect-[9/16] bg-black rounded-lg overflow-hidden relative">
                {!isVideoLoaded && (
                  <div className="absolute inset-0 flex items-center justify-center bg-gray-900">
                    <div className="text-center">
                      <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-white mx-auto mb-2"></div>
                      <p className="text-white text-sm">Loading video...</p>
                    </div>
                  </div>
                )}
                <video
                  className={`w-full h-full object-cover transition-opacity duration-300 ${
                    isVideoLoaded ? 'opacity-100' : 'opacity-0'
                  }`}
                  controls
                  preload="metadata"
                  poster={benefits.posterImage ?? undefined}
                  onLoadedData={() => setIsVideoLoaded(true)}
                  onCanPlay={() => setIsVideoLoaded(true)}
                >
                  <source src={benefits.videoUrl ?? undefined} type="video/mp4" />
                  Your browser does not support the video tag.
                </video>
              </div>
            </div>
          </div>
          <p className="text-black-700 mt-4 text-sm">
            Watch this informative video to learn more about the incredible benefits of {productName}
          </p>
        </div>
      )}

      {/* Nutritional Comparison */}
      {hasNutrients && (
        <div className="bg-beige-300/80 backdrop-blur-sm border border-beige-400/50 rounded-2xl p-8 shadow-xl">
          <div className="text-center mb-8">
            <h3 className="text-2xl font-heading font-bold text-black-900 mb-4">
              Nutritional Power Comparison
            </h3>
            <p className="text-lg text-black-700">
              See how {productName} compares to other superfoods
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-4">
              {benefits.nutrients
                .slice(0, Math.ceil(benefits.nutrients.length / 2))
                .map((n) => (
                  <NutrientCard key={n.label} {...n} />
                ))}
            </div>
            <div className="space-y-4">
              {benefits.nutrients
                .slice(Math.ceil(benefits.nutrients.length / 2))
                .map((n) => (
                  <NutrientCard key={n.label} {...n} />
                ))}
            </div>
          </div>

          {benefits.note && (
            <div className="mt-8 text-center">
              <p className="text-black-700 text-sm">{benefits.note}</p>
            </div>
          )}
        </div>
      )}
    </motion.div>
  );
};

export default BenefitsContent;
