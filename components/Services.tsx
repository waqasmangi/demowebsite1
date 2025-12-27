
import React from 'react';
import { Flame, Bath, Wrench, Hammer, ArrowRight } from 'lucide-react';
import Reveal from './Reveal';
import TiltCard from './TiltCard';
import { ServiceItem } from '../types';

const Services: React.FC = () => {
  const services: ServiceItem[] = [
    { 
      icon: <Flame className="w-10 h-10 text-orange-500" />, 
      title: "Boiler Installs", 
      desc: "High-efficiency boiler replacements and upgrades with fast turnaround times.",
      bg: "bg-orange-100"
    },
    { 
      icon: <Bath className="w-10 h-10 text-cyan-500" />, 
      title: "Bathrooms", 
      desc: "Complete refurbishment: tiling, appliances, and beautiful designer finishes.",
      bg: "bg-cyan-100"
    },
    { 
      icon: <Wrench className="w-10 h-10 text-blue-500" />, 
      title: "Emergency Repairs", 
      desc: "Quick fixes for leaks, bursts, and heating issues. Same-day emergency service.",
      bg: "bg-blue-100"
    },
    { 
      icon: <Hammer className="w-10 h-10 text-purple-500" />, 
      title: "Kitchen Plumbing", 
      desc: "Full kitchen appliance fitting and custom pipework for modern renovations.",
      bg: "bg-purple-100"
    }
  ];

  return (
    <section id="services" className="py-24 relative z-10">
      <div className="max-w-7xl mx-auto px-4">
        <Reveal className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-black text-slate-900 mb-4">Our Services</h2>
          <p className="text-slate-500 max-w-2xl mx-auto text-lg font-medium">Professional expertise delivered with a smile. We cover all your domestic plumbing needs.</p>
        </Reveal>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, index) => (
            <Reveal key={index} delay={index * 100}>
              <TiltCard className="rounded-[30px] p-8 flex flex-col items-start h-full group">
                <div className={`absolute -right-8 -top-8 w-32 h-32 rounded-full ${service.bg} opacity-50 blur-2xl group-hover:scale-150 transition-all duration-500`}></div>
                
                <div className="relative z-10 flex flex-col h-full">
                  <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center shadow-lg mb-6 group-hover:scale-110 group-hover:rotate-6 transition-all duration-300">
                    {service.icon}
                  </div>
                  
                  <h3 className="text-2xl font-bold text-slate-900 mb-3">{service.title}</h3>
                  <p className="text-slate-500 leading-relaxed mb-8 flex-grow">{service.desc}</p>
                  
                  <button className="flex items-center gap-2 font-black text-blue-600 uppercase tracking-wider text-sm group-hover:gap-4 transition-all">
                    Learn More <ArrowRight size={16} />
                  </button>
                </div>
              </TiltCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
