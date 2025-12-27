
import React from 'react';
import { Star, Shield, Award, MapPin } from 'lucide-react';
import { BUSINESS_INFO, REVIEWS } from '../constants';

const TrustSignals: React.FC = () => {
  return (
    <div className="bg-white border-y border-slate-100 py-10 relative z-20 -mt-8 mx-4 md:mx-auto max-w-5xl rounded-2xl shadow-xl">
      <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-slate-100">
        <div className="flex flex-col items-center justify-center p-6 text-center">
          <div className="flex gap-1 mb-2">
            {[...Array(5)].map((_, i) => (
              <Star key={i} size={24} className="text-yellow-400 fill-yellow-400" />
            ))}
          </div>
          <span className="text-2xl font-bold text-slate-900">{BUSINESS_INFO.rating}.0 Rating</span>
          <span className="text-sm text-slate-500 font-medium">49 Verified Google Reviews</span>
        </div>

        <div className="flex items-center gap-5 p-6 justify-center">
          <div className="w-14 h-14 bg-blue-50 rounded-full flex items-center justify-center text-blue-600 shrink-0">
            <Award size={32} />
          </div>
          <div>
            <h3 className="font-bold text-lg text-slate-900 leading-tight">Expert Local Pros</h3>
            <p className="text-sm text-slate-500">Highly skilled Houston team</p>
          </div>
        </div>

        <div className="flex items-center gap-5 p-6 justify-center">
          <div className="w-14 h-14 bg-green-50 rounded-full flex items-center justify-center text-green-600 shrink-0">
            <Shield size={32} />
          </div>
          <div>
            <h3 className="font-bold text-lg text-slate-900 leading-tight">Fully Insured</h3>
            <p className="text-sm text-slate-500">Peace of mind guaranteed</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TrustSignals;
