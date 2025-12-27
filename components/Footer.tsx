
import React from 'react';
import { BUSINESS_INFO } from '../constants';

const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-900 text-white pt-16 pb-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div className="lg:col-span-2">
            <a href="#" className="flex flex-col mb-6">
              <span className="text-2xl font-extrabold tracking-tighter">A1 PAINTING</span>
              <span className="text-[10px] font-bold tracking-widest uppercase text-blue-400">HOUSTON, TX</span>
            </a>
            <p className="text-slate-400 text-lg leading-relaxed max-w-md">
              Professional interior and exterior painting services for Houston homeowners and business owners. Focused on quality, clean-up, and customer satisfaction.
            </p>
          </div>

          <div>
            <h4 className="font-bold text-lg mb-6">Quick Links</h4>
            <ul className="space-y-4">
              {['Home', 'Services', 'Why Us', 'FAQ', 'Contact'].map((link) => (
                <li key={link}>
                  <a 
                    href={`#${link.toLowerCase().replace(' ', '')}`} 
                    className="text-slate-400 hover:text-white transition-colors"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-lg mb-6">Contact</h4>
            <p className="text-slate-400 mb-4">{BUSINESS_INFO.address}</p>
            <p className="text-blue-400 font-bold text-xl mb-4">{BUSINESS_INFO.phone}</p>
            <p className="text-slate-400">{BUSINESS_INFO.hours}</p>
          </div>
        </div>

        <div className="pt-8 border-t border-slate-800 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-slate-500">
          <p>© {new Date().getFullYear()} A1 Painting. All Rights Reserved.</p>
          <p>Professional Painter Houston, TX • Fully Insured</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
