import { motion } from 'framer-motion';
import type { TraceabilityData } from '../../data/productPages';
import SectionPlaceholder from './SectionPlaceholder';

/**
 * Traceability tab — farmer details, growing timeline, fertigation schedule.
 * Lifted from the former `MoringaProduct.tsx` and made data-driven.
 */
const Row = ({ label, value }: { label: string; value: string }) => (
  <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center py-2 sm:py-3 border-b border-beige-400">
    <span className="font-semibold text-black-900 text-sm sm:text-base">{label}</span>
    <span className="text-black-700 text-sm sm:text-base">{value}</span>
  </div>
);

const TraceabilityContent = ({
  productName,
  traceability: t,
}: {
  productName: string;
  traceability: TraceabilityData;
}) => {
  const hasFarmer = !!(t.farmerName || t.village || t.area || t.farmerImage);
  const hasTimeline = !!(t.sowingDate || t.processingDate);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="max-w-4xl mx-auto"
    >
      <div className="text-center mb-12">
        <h2 className="text-3xl sm:text-4xl font-heading font-bold text-black-900 mb-4">
          Farm{' '}
          <span className="bg-gradient-to-r from-green-600 to-green-800 bg-clip-text text-transparent">
            Traceability
          </span>
        </h2>
        <p className="text-lg text-black-700">
          Know exactly where your {productName} comes from - from farm to your table
        </p>
      </div>

      {!hasFarmer && !hasTimeline ? (
        <SectionPlaceholder message="Farm traceability for this product is coming soon." />
      ) : (
        <div className="bg-beige-300/80 backdrop-blur-sm border border-beige-400/50 rounded-2xl p-4 sm:p-6 md:p-8 shadow-xl">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8">
            {hasFarmer && (
              <div>
                <h3 className="text-2xl font-heading font-bold text-black-900 mb-6">Farmer Details</h3>

                {t.farmerImage && (
                  <div className="mb-6">
                    <img
                      src={t.farmerImage}
                      alt={t.farmerName ? `Farmer ${t.farmerName}` : 'Farmer'}
                      className="w-full h-auto max-h-80 object-contain rounded-lg shadow-lg"
                    />
                  </div>
                )}

                <div className="space-y-3 sm:space-y-4">
                  {t.farmerName && <Row label="Farmer Name:" value={t.farmerName} />}
                  {t.village && <Row label="Village:" value={t.village} />}
                  {t.area && <Row label="Area:" value={t.area} />}
                </div>
              </div>
            )}

            {hasTimeline && (
              <div>
                <h3 className="text-2xl font-heading font-bold text-black-900 mb-6">Growing Timeline</h3>
                <div className="space-y-3 sm:space-y-4">
                  {t.sowingDate && <Row label="Sowing Date:" value={t.sowingDate} />}
                  {t.processingDate && <Row label="Processing Date:" value={t.processingDate} />}
                </div>
              </div>
            )}
          </div>

          <div className="mt-6 sm:mt-8">
            <h3 className="text-xl sm:text-2xl font-heading font-bold text-black-900 mb-4 sm:mb-6">
              Fertigation Schedule
            </h3>
            <div className="bg-white rounded-lg p-4 sm:p-6">
              <p className="text-black-700 text-center text-sm sm:text-base">
                {t.fertigation ?? 'Detailed fertigation schedule information will be displayed here'}
              </p>
            </div>
          </div>
        </div>
      )}
    </motion.div>
  );
};

export default TraceabilityContent;
