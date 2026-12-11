import { Leaf } from 'lucide-react';

/**
 * Graceful "content coming soon" block shown when a tab's data has not been
 * filled in yet. Keeps every landing page looking complete while the team
 * supplies per-product content.
 */
const SectionPlaceholder = ({ message }: { message?: string }) => (
  <div className="max-w-2xl mx-auto">
    <div className="bg-beige-300/80 backdrop-blur-sm border border-beige-400/50 rounded-2xl p-10 shadow-xl text-center">
      <div className="w-14 h-14 mx-auto mb-4 rounded-full bg-green-100 flex items-center justify-center">
        <Leaf className="w-7 h-7 text-green-600" />
      </div>
      <p className="text-black-700 text-base sm:text-lg">
        {message ?? 'Content coming soon.'}
      </p>
    </div>
  </div>
);

export default SectionPlaceholder;
