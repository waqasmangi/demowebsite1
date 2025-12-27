
import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-white py-12 border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-6 text-center md:text-left">
         <div>
            <h2 className="text-3xl font-black text-slate-900 tracking-tighter">ELLIS</h2>
            <p className="text-slate-500 font-medium">Plumbing & Heating Services</p>
         </div>
         
         <div className="flex gap-8 text-sm text-slate-600 font-bold">
            <a href="#" className="hover:text-blue-600 transition-colors">Home</a>
            <a href="#services" className="hover:text-blue-600 transition-colors">Services</a>
            <a href="#reviews" className="hover:text-blue-600 transition-colors">Reviews</a>
         </div>

         <div className="text-right text-sm text-slate-400">
            <p>&copy; {new Date().getFullYear()} Ellis Plumbing & Heating.</p>
            <p>Birmingham B14 0GG</p>
         </div>
      </div>
    </footer>
  );
};

export default Footer;
