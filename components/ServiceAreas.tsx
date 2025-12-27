
import React from 'react';
import { MapPin, ArrowRight } from 'lucide-react';
import { SERVICE_AREAS, BUSINESS_INFO } from '../constants';

const ServiceAreas: React.FC = () => {
  return (
    <section className="py-20 bg-blue-900 text-white relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="w-full h-full">
          <pattern id="grid" width="10" height="10" patternUnits="userSpaceOnUse">
            <path d="M 10 0 L 0 0 0 10" fill="none" stroke="currentColor" strokeWidth="0.5"/>
          </pattern>
          <rect width="100" height="100" fill="url(#grid)" />
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-extrabold mb-6">Serving the Heart of Houston</h2>
          <p className="text-blue-200 text-lg max-w-2xl mx-auto">
            Based in River Oaks, we travel throughout the Houston metro area to bring high-quality painting to your neighborhood.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8">
          {SERVICE_AREAS.map((area, i) => (
            <div 
              key={i} 
              className="bg-white/10 backdrop-blur-md border border-white/20 p-6 rounded-2xl flex flex-col items-center text-center transition-all hover:bg-white hover:text-blue-900 group"
            >
              <MapPin className="mb-3 text-blue-400 group-hover:text-blue-600" size={24} />
              <span className="font-bold text-lg">{area}</span>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <a 
            href={`tel:${BUSINESS_INFO.phoneRaw}`}
            className="inline-flex items-center gap-3 bg-white text-blue-900 px-8 py-4 rounded-xl font-extrabold text-xl hover:bg-blue-50 transition-colors shadow-lg"
          >
            Check Availability In My Area <ArrowRight />
          </a>
        </div>
      </div>
    </section>
  );
};

export default ServiceAreas;
