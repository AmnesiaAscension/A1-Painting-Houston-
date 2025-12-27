
import React from 'react';
import { PhoneCall } from 'lucide-react';
import { BUSINESS_INFO } from '../constants';

const StickyCTA: React.FC = () => {
  return (
    <div className="md:hidden fixed bottom-0 left-0 right-0 z-50 p-4 bg-gradient-to-t from-white via-white to-transparent pointer-events-none">
      <a
        href={`tel:${BUSINESS_INFO.phoneRaw}`}
        className="w-full bg-blue-600 hover:bg-blue-700 text-white py-4 rounded-2xl flex items-center justify-center gap-3 font-extrabold text-xl shadow-2xl shadow-blue-500/50 pointer-events-auto transition-transform active:scale-95"
      >
        <PhoneCall size={24} className="animate-pulse" />
        CALL FOR FREE ESTIMATE
      </a>
    </div>
  );
};

export default StickyCTA;
