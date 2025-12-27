
import React from 'react';
import { Check, Clock, UserCheck, Sparkles, PaintBucket } from 'lucide-react';

const WhyChooseUs: React.FC = () => {
  const benefits = [
    {
      title: "Reliability You Can Count On",
      desc: "No more ghosting or late arrivals. We respect your time and property.",
      icon: <Clock className="text-blue-600" />
    },
    {
      title: "Flawless Preparation",
      desc: "We don't cut corners. Proper sanding, cleaning, and priming for every job.",
      icon: <PaintBucket className="text-blue-600" />
    },
    {
      title: "Houston Climate Expertise",
      desc: "We use high-quality paints designed to withstand Houston heat and humidity.",
      icon: <Sparkles className="text-blue-600" />
    },
    {
      title: "Experienced Craftsmen",
      desc: "Your home is in good hands with our vetted, professional local painters.",
      icon: <UserCheck className="text-blue-600" />
    }
  ];

  return (
    <section className="py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          <div className="flex-1">
            <h2 className="text-sm font-bold text-blue-600 uppercase tracking-widest mb-3">The A1 Difference</h2>
            <h3 className="text-3xl md:text-5xl font-extrabold text-slate-900 mb-8 leading-tight">
              Tired of Unreliable Painters? <br />
              <span className="text-blue-600">Experience Professionalism.</span>
            </h3>
            <p className="text-lg text-slate-600 mb-10 leading-relaxed">
              We know the struggle of finding a painter who actually shows up and cleans up. 
              At A1 Painting, we've built our reputation in Houston on transparent pricing, stellar communication, and unmatched quality.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
              {benefits.map((benefit, i) => (
                <div key={i} className="flex gap-4">
                  <div className="w-12 h-12 bg-blue-50 rounded-lg flex items-center justify-center shrink-0">
                    {benefit.icon}
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900 mb-1">{benefit.title}</h4>
                    <p className="text-sm text-slate-500 leading-snug">{benefit.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="flex-1 relative">
            <div className="relative z-10 rounded-3xl overflow-hidden shadow-2xl">
              <img 
                src="https://images.unsplash.com/photo-1562664377-709f2c337eb2?q=80&w=2070&auto=format&fit=crop" 
                alt="High quality painting results"
                className="w-full aspect-square object-cover"
              />
            </div>
            {/* Decorative elements */}
            <div className="absolute -top-10 -right-10 w-40 h-40 bg-blue-600 rounded-full blur-3xl opacity-20"></div>
            <div className="absolute -bottom-10 -left-10 w-64 h-64 bg-blue-400 rounded-full blur-3xl opacity-10"></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
