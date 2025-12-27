
import React from 'react';
import { PhoneCall, MessageSquare, Clock, MapPin } from 'lucide-react';
import { BUSINESS_INFO } from '../constants';

const ContactSection: React.FC = () => {
  return (
    <section className="py-24 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-blue-600 rounded-[2.5rem] p-8 md:p-16 flex flex-col lg:flex-row items-center gap-16 relative overflow-hidden shadow-2xl shadow-blue-200">
          {/* Background decoration */}
          <div className="absolute top-0 right-0 w-1/2 h-full bg-white/5 skew-x-12 translate-x-20"></div>

          <div className="flex-1 relative z-10">
            <h2 className="text-4xl md:text-5xl font-extrabold text-white mb-6 leading-tight">
              Ready to Refresh Your Home? <br />
              <span className="text-blue-200 underline decoration-white/30 decoration-8 underline-offset-8 italic">Call for your free estimate.</span>
            </h2>
            <p className="text-blue-100 text-lg mb-10 max-w-md">
              Speak directly with a local professional. No bots, no delays. 
              We're ready to answer your questions and schedule your project today.
            </p>

            <div className="space-y-6">
              <div className="flex items-center gap-4 text-white">
                <div className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center">
                  <Clock size={20} />
                </div>
                <span className="font-semibold text-lg">{BUSINESS_INFO.hours}</span>
              </div>
              <div className="flex items-center gap-4 text-white">
                <div className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center">
                  <MapPin size={20} />
                </div>
                <span className="font-semibold text-lg">{BUSINESS_INFO.address}</span>
              </div>
            </div>
          </div>

          <div className="flex-1 w-full lg:max-w-md relative z-10">
            <div className="bg-white rounded-3xl p-8 shadow-xl">
              <div className="text-center mb-8">
                <h3 className="text-2xl font-bold text-slate-900 mb-2">Speak to a Pro</h3>
                <p className="text-slate-500 font-medium">Get a quote in minutes over the phone</p>
              </div>

              <a 
                href={`tel:${BUSINESS_INFO.phoneRaw}`}
                className="flex flex-col items-center group"
              >
                <div className="w-24 h-24 bg-blue-600 text-white rounded-full flex items-center justify-center mb-6 shadow-xl group-hover:scale-110 transition-transform ring-4 ring-blue-50">
                  <PhoneCall size={40} />
                </div>
                <span className="text-3xl font-extrabold text-blue-600 tracking-tighter mb-2 group-hover:text-blue-700 transition-colors">
                  {BUSINESS_INFO.phone}
                </span>
                <span className="text-slate-400 font-bold uppercase tracking-widest text-xs">Tap to Dial Now</span>
              </a>

              <div className="mt-8 pt-8 border-t border-slate-100 grid grid-cols-2 gap-4">
                <div className="text-center">
                   <div className="text-blue-600 font-bold text-xl leading-none">5.0</div>
                   <div className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Rating</div>
                </div>
                <div className="text-center">
                   <div className="text-blue-600 font-bold text-xl leading-none">49</div>
                   <div className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Reviews</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
