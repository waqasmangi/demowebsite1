
import React, { useState } from 'react';
import { Flame, Menu, X, Phone } from 'lucide-react';

interface HeaderProps {
  scrolled: boolean;
}

const Header: React.FC<HeaderProps> = ({ scrolled }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navLinks = [
    { name: 'Services', href: '#services' },
    { name: 'About', href: '#about' },
    { name: 'Reviews', href: '#reviews' },
  ];

  return (
    <nav className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? 'glass-panel py-3 shadow-lg' : 'bg-transparent py-6'}`}>
      <div className="max-w-7xl mx-auto px-4 flex justify-between items-center">
        {/* Logo */}
        <div className="flex items-center gap-3 cursor-pointer" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
          <div className={`p-2.5 rounded-xl transition-all duration-500 ${scrolled ? 'bg-blue-600 text-white' : 'bg-white text-blue-600 shadow-xl'}`}>
            <Flame size={24} className="animate-pulse" />
          </div>
          <div>
            <h1 className="text-2xl font-black leading-none tracking-tight text-slate-900">ELLIS</h1>
            <p className="text-[10px] font-bold text-blue-600 tracking-[0.2em] uppercase">Plumbing & Heating</p>
          </div>
        </div>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center space-x-2">
          {navLinks.map((link) => (
            <a 
              key={link.name}
              href={link.href}
              className="px-5 py-2 rounded-full font-bold text-slate-600 hover:text-blue-600 hover:bg-white/50 transition-all duration-300"
            >
              {link.name}
            </a>
          ))}
          <a 
            href="tel:07854027655" 
            className="ml-4 btn-liquid text-white px-8 py-3 rounded-full font-bold flex items-center gap-2 shadow-lg"
          >
            <Phone size={18} />
            07854 027655
          </a>
        </div>

        {/* Mobile Toggle */}
        <button 
          className="md:hidden text-slate-800 p-2 glass-panel rounded-lg" 
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden absolute top-full left-0 w-full glass-panel border-t border-white/40 shadow-xl py-4 px-4 flex flex-col space-y-3">
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href} 
              className="text-left font-bold text-slate-700 py-3 px-4 rounded-xl hover:bg-white/50"
              onClick={() => setIsMenuOpen(false)}
            >
              {link.name}
            </a>
          ))}
          <a href="tel:07854027655" className="bg-gradient-to-r from-blue-600 to-cyan-600 text-white py-4 rounded-xl font-bold text-center flex justify-center items-center gap-2 shadow-lg">
            Call Ishmael Now
          </a>
        </div>
      )}
    </nav>
  );
};

export default Header;
