import { motion } from 'framer-motion';
import { FileText } from 'lucide-react';
import type { QualityData } from '../../data/productPages';
import SectionPlaceholder from './SectionPlaceholder';

/**
 * Quality tab — downloadable + embedded lab-report PDF and a report summary.
 * Lifted from the former `MoringaProduct.tsx` and made data-driven.
 */
const QualityContent = ({
  productName,
  quality,
}: {
  productName: string;
  quality: QualityData;
}) => {
  const pdfUrl = quality.pdfUrl;
  const lab = quality.report?.lab ?? 'our certified laboratory';
  const downloadName = `Amrti_${productName.replace(/\s+/g, '_')}_Quality_Test_Report.pdf`;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="max-w-4xl mx-auto"
    >
      <div className="text-center mb-12">
        <h2 className="text-3xl sm:text-4xl font-heading font-bold text-black-900 mb-4">
          Quality{' '}
          <span className="bg-gradient-to-r from-green-600 to-green-800 bg-clip-text text-transparent">
            Test Report
          </span>
        </h2>
        <p className="text-lg text-black-700">
          Latest comprehensive quality testing report from our certified laboratory
        </p>
      </div>

      {!pdfUrl ? (
        <SectionPlaceholder message="The quality test report for this product is coming soon." />
      ) : (
        <>
          {/* Download Report Button */}
          <div className="text-center mb-8">
            <a
              href={pdfUrl}
              download={downloadName}
              className="inline-flex items-center space-x-2 px-6 py-3 bg-green-600 hover:bg-green-700 text-white font-medium rounded-lg shadow-elegant hover:shadow-premium transition-all duration-300"
            >
              <FileText className="w-5 h-5" />
              <span>Download Full Report (PDF)</span>
            </a>
          </div>

          <div className="bg-beige-300/80 backdrop-blur-sm border border-beige-400/50 rounded-2xl p-6 shadow-xl">
            <div className="text-center mb-6">
              <div className="flex items-center justify-center space-x-2 mb-3">
                <FileText className="w-6 h-6 text-green-600" />
                <h3 className="text-2xl font-heading font-bold text-black-900">
                  Complete Quality Test Report
                </h3>
              </div>
              <p className="text-black-700">
                Full laboratory test report from {lab} with official stamp and certification
              </p>
            </div>

            <h3 className="text-2xl font-heading font-bold text-black-900 mb-6 text-center">
              Quality Test Report
            </h3>

            {/* Embedded PDF Viewer */}
            <div className="mb-6 border border-gray-300 rounded-lg overflow-hidden">
              <embed
                src={`${pdfUrl}#toolbar=1&navpanes=1&scrollbar=1`}
                type="application/pdf"
                width="100%"
                height="600px"
                title="Test Report PDF"
              />
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <a
                href={pdfUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center space-x-2 px-6 py-3 bg-green-600 hover:bg-green-700 text-white font-medium rounded-lg transition-colors duration-300"
              >
                <FileText className="w-5 h-5" />
                <span>View Full Report</span>
              </a>

              <a
                href={pdfUrl}
                download={downloadName}
                className="inline-flex items-center space-x-2 px-6 py-3 bg-gray-600 hover:bg-gray-700 text-white font-medium rounded-lg transition-colors duration-300"
              >
                <FileText className="w-5 h-5" />
                <span>Download Report</span>
              </a>
            </div>

            {/* Report Summary */}
            <div className="bg-green-50 border border-green-200 rounded-xl p-6 mt-6">
              <h4 className="text-xl font-heading font-bold text-green-800 mb-4 text-center">
                Report Summary
              </h4>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-center mb-4">
                <div>
                  <p className="text-2xl font-bold text-green-600">100%</p>
                  <p className="text-sm text-green-700">Pass Rate</p>
                </div>
                <div>
                  <p className="text-2xl font-bold text-green-600">ISO Certified</p>
                  <p className="text-sm text-green-700">Laboratory</p>
                </div>
                <div>
                  <p className="text-2xl font-bold text-green-600">Premium</p>
                  <p className="text-sm text-green-700">Quality Standards</p>
                </div>
              </div>
              <p className="text-center text-green-700 text-sm">
                This complete test report from {lab} includes all nutritional analysis, safety tests,
                and quality certifications. Our {productName} consistently meets the highest quality
                standards with comprehensive testing for nutritional content, purity, and safety.
              </p>
            </div>
          </div>
        </>
      )}
    </motion.div>
  );
};

export default QualityContent;
