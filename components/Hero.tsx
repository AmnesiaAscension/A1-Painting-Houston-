
import React from 'react';
import { PhoneCall, Star, CheckCircle } from 'lucide-react';
import { BUSINESS_INFO } from '../constants';

const Hero: React.FC = () => {
  return (
    <div className="relative min-h-[90vh] flex items-center pt-20 overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1589939705384-5185137a7f0f?q=80&w=2070&auto=format&fit=crop"
          alt="Professional Painter in Houston"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-blue-950/90 via-blue-900/80 to-transparent"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full py-12 md:py-24">
        <div className="max-w-2xl">
          {/* Trust Badge */}
          <div className="inline-flex items-center gap-2 bg-blue-600/20 backdrop-blur-sm border border-blue-400/30 text-blue-100 px-4 py-2 rounded-full mb-6 animate-fade-in">
            <Star size={16} className="text-yellow-400 fill-yellow-400" />
            <span className="text-sm font-semibold tracking-wide uppercase">Top-Rated Painter in Houston</span>
          </div>

          <h1 className="text-4xl md:text-6xl lg:text-7xl font-extrabold text-white leading-tight mb-6">
            Flawless Painting <br />
            <span className="text-blue-400">Guaranteed Results.</span>
          </h1>

          <p className="text-lg md:text-xl text-slate-200 mb-8 max-w-xl leading-relaxed">
            Reliable residential and commercial painting in Houston, TX. 
            From <span className="text-white font-bold underline decoration-blue-500">Montrose</span> to <span className="text-white font-bold underline decoration-blue-500">The Heights</span>, we deliver 5-star quality you can trust.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 mb-10">
            <a
              href={`tel:${BUSINESS_INFO.phoneRaw}`}
              className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-5 rounded-xl font-bold text-xl flex items-center justify-center gap-3 transition-all hover:scale-105 shadow-xl shadow-blue-900/40"
            >
              <PhoneCall />
              Get My Free Estimate
            </a>
            <div className="flex flex-col justify-center px-4">
              <span className="text-white font-bold text-2xl tracking-tight">{BUSINESS_INFO.phone}</span>
              <span className="text-blue-300 text-xs font-bold uppercase tracking-widest">Available 24/7 for Inquiries</span>
            </div>
          </div>

          <ul className="space-y-3">
            {[
              "5.0 Rating • 49 Verified Reviews",
              "Local Houston Experts",
              "Clean, Professional & On Time"
            ].map((item, idx) => (
              <li key={idx} className="flex items-center gap-3 text-slate-100">
                <CheckCircle className="text-green-400 shrink-0" size={20} />
                <span className="font-medium">{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Hero;
