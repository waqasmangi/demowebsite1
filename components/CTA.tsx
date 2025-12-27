
import React from 'react';
import { Phone, Clock } from 'lucide-react';
import Reveal from './Reveal';

const CTA: React.FC = () => {
  return (
    <section className="py-20 px-4">
      <Reveal>
        <div className="max-w-5xl mx-auto bg-gradient-to-br from-blue-600 to-cyan-600 rounded-[3rem] p-12 md:p-20 text-center text-white relative overflow-hidden shadow-2xl hover:scale-[1.01] transition-transform duration-500">
          <div className="absolute top-0 left-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-10"></div>
          
          <div className="relative z-10">
            <h2 className="text-4xl md:text-6xl font-black mb-6 tracking-tight">Let's Fix It Today.</h2>
            <p className="text-blue-100 text-xl md:text-2xl mb-10 max-w-2xl mx-auto font-medium">
              Boiler breakdowns, bathroom renovations, or urgent leaks. Ishmael is ready to help.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <a href="tel:07854027655" className="bg-white text-blue-600 px-10 py-5 rounded-full font-black text-xl flex items-center gap-3 hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
                <Phone className="animate-bounce" /> 07854 027655
              </a>
              <div className="flex items-center gap-2 text-blue-100 font-bold px-6 py-4 bg-white/10 rounded-full backdrop-blur-md">
                <Clock size={20} /> Open until 12am
              </div>
            </div>
            <p className="mt-8 text-sm opacity-80 font-medium tracking-wide uppercase">Alcester Rd S, King's Heath, Birmingham B14 0GG</p>
          </div>
        </div>
      </Reveal>
    </section>
  );
};

export default CTA;
