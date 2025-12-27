
import React from 'react';
import { Clock, ShieldCheck, Home, MapPin } from 'lucide-react';
import Reveal from './Reveal';

const About: React.FC = () => {
  const trustItems = [
    { icon: <Clock size={20} />, text: "Open Late (until 12am)" },
    { icon: <ShieldCheck size={20} />, text: "Gas Safe Registered" },
    { icon: <Home size={20} />, text: "Clean & Tidy Work" },
    { icon: <MapPin size={20} />, text: "King's Heath Local" },
  ];

  return (
    <section id="about" className="py-24 bg-slate-900 text-white relative overflow-hidden">
      <div className="absolute top-0 right-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-5"></div>
      
      <div className="max-w-7xl mx-auto px-4 relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          <Reveal className="lg:w-1/2">
            <div className="inline-block px-3 py-1 rounded bg-blue-500/20 border border-blue-500/30 text-blue-300 font-bold text-xs uppercase tracking-widest mb-4">
              Local Expertise
            </div>
            <h2 className="text-4xl md:text-5xl font-black mb-6">Meet Ishmael & The Team</h2>
            <p className="text-slate-300 text-lg leading-relaxed mb-6">
              With <strong>97 Five-Star Reviews</strong> on Google, we've built a reputation for reliability and quality. We treat every home with the utmost respect.
            </p>
            <p className="text-slate-300 text-lg leading-relaxed mb-8">
              Based in King's Heath (B14), we provide rapid responses to emergencies and scheduled renovations. We're not just plumbers; we're your neighbors.
            </p>
            
            <div className="grid grid-cols-2 gap-4">
              {trustItems.map((item, i) => (
                <div key={i} className="flex items-center gap-3 bg-white/5 p-4 rounded-xl border border-white/5 hover:bg-white/10 transition-colors">
                  <span className="text-blue-400">{item.icon}</span>
                  <span className="font-bold text-sm">{item.text}</span>
                </div>
              ))}
            </div>
          </Reveal>

          <Reveal className="lg:w-1/2" delay={200}>
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-[40px] rotate-3 blur-lg opacity-30"></div>
              <div className="glass-panel bg-slate-800/40 p-8 rounded-[40px] border border-white/10 relative backdrop-blur-xl">
                <h3 className="text-2xl font-bold mb-6">Service Specials</h3>
                <div className="space-y-4">
                  <div className="flex items-center justify-between p-4 bg-white/5 rounded-2xl border border-white/5 hover:bg-white/10 transition-all">
                    <span className="font-medium text-slate-200">Full Boiler Swaps</span>
                    <span className="text-green-400 font-bold">Recommended</span>
                  </div>
                  <div className="flex items-center justify-between p-4 bg-white/5 rounded-2xl border border-white/5 hover:bg-white/10 transition-all">
                    <span className="font-medium text-slate-200">Bathroom Tiling</span>
                    <span className="text-blue-400 font-bold">Immaculate</span>
                  </div>
                  <div className="flex items-center justify-between p-4 bg-white/5 rounded-2xl border border-white/5 hover:bg-white/10 transition-all">
                    <span className="font-medium text-slate-200">Radiator Upgrades</span>
                    <span className="text-orange-400 font-bold">Energy Saving</span>
                  </div>
                </div>
                <div className="mt-8 pt-8 border-t border-white/10 text-center">
                  <p className="text-slate-400 text-sm mb-2">Direct help line</p>
                  <a href="tel:07854027655" className="text-2xl font-black text-white hover:text-blue-400 transition-colors">07854 027655</a>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
};

export default About;
