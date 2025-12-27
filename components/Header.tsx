
import React from 'react';
import { PhoneCall, Menu, X } from 'lucide-react';
import { BUSINESS_INFO } from '../constants';

interface HeaderProps {
  isScrolled: boolean;
}

const Header: React.FC<HeaderProps> = ({ isScrolled }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'Services', href: '#services' },
    { name: 'Why Us', href: '#about' },
    { name: 'FAQ', href: '#faq' },
  ];

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-white shadow-md py-3' : 'bg-transparent py-5'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        <div className="flex items-center">
          <a href="#" className="flex flex-col">
            <span className={`text-2xl font-extrabold tracking-tighter ${isScrolled ? 'text-blue-900' : 'text-white'}`}>
              A1 PAINTING
            </span>
            <span className={`text-[10px] font-bold tracking-widest uppercase ${isScrolled ? 'text-blue-600' : 'text-blue-100'}`}>
              HOUSTON, TX
            </span>
          </a>
        </div>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center space-x-8">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className={`font-medium transition-colors hover:text-blue-500 ${isScrolled ? 'text-slate-700' : 'text-white'}`}
            >
              {link.name}
            </a>
          ))}
          <a
            href={`tel:${BUSINESS_INFO.phoneRaw}`}
            className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-full font-bold flex items-center gap-2 transition-transform hover:scale-105"
          >
            <PhoneCall size={18} />
            {BUSINESS_INFO.phone}
          </a>
        </nav>

        {/* Mobile Toggle */}
        <div className="md:hidden flex items-center gap-4">
           <a
            href={`tel:${BUSINESS_INFO.phoneRaw}`}
            className="text-blue-600 bg-white p-2 rounded-full shadow-lg"
          >
            <PhoneCall size={20} />
          </a>
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className={`${isScrolled ? 'text-slate-900' : 'text-white'}`}
          >
            {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      {mobileMenuOpen && (
        <div className="md:hidden fixed inset-0 z-40 bg-white pt-24 px-6 flex flex-col gap-6 animate-in slide-in-from-top duration-300">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              className="text-2xl font-bold text-slate-800 border-b border-slate-100 pb-2"
            >
              {link.name}
            </a>
          ))}
          <a
            href={`tel:${BUSINESS_INFO.phoneRaw}`}
            className="mt-4 w-full bg-blue-600 text-white py-4 rounded-xl text-center text-xl font-bold flex items-center justify-center gap-3"
          >
            <PhoneCall />
            Call Now: {BUSINESS_INFO.phone}
          </a>
        </div>
      )}
    </header>
  );
};

export default Header;
