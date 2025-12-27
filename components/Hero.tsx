
import React from 'react';
import { ArrowRight, Star, Flame, CheckCircle } from 'lucide-react';
import Reveal from './Reveal';

const Hero: React.FC = () => {
  return (
    <section id="home" className="relative min-h-screen flex items-center pt-24 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 w-full relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          
          <div className="lg:w-1/2 space-y-8">
            <Reveal>
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-panel text-blue-700 font-bold text-sm border border-blue-200 shadow-lg animate-float">
                <span className="flex h-3 w-3 relative">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-3 w-3 bg-green-500"></span>
                </span>
                Serving King's Heath & Birmingham
              </div>
            </Reveal>
            
            <Reveal delay={100}>
              <h1 className="text-5xl lg:text-7xl font-black text-slate-900 leading-[1.05]">
                The Local <br/>
                <span className="text-gradient">Heating Heroes.</span>
              </h1>
            </Reveal>
            
            <Reveal delay={200}>
              <p className="text-xl text-slate-600 max-w-lg leading-relaxed font-medium">
                Led by Ishmael, we provide tidy, efficient, and professional plumbing services. From leaking baths to full boiler installs, we get it done right.
              </p>
            </Reveal>
            
            <Reveal delay={300}>
              <div className="flex flex-col sm:flex-row gap-5 pt-2">
                <a href="tel:07854027655" className="btn-liquid px-8 py-4 rounded-2xl text-white font-bold text-lg flex justify-center items-center gap-2 shadow-2xl">
                  Call 07854 027655 <ArrowRight size={20} />
                </a>
                <div className="glass-panel px-6 py-4 rounded-2xl flex items-center gap-4 hover:scale-105 transition-transform duration-300">
                  <div className="text-center">
                     <span className="block text-3xl font-black text-slate-900 leading-none">5.0</span>
                  </div>
                  <div className="h-8 w-px bg-slate-300"></div>
                  <div>
                    <div className="flex text-yellow-400 text-xs mb-1">
                      {[1,2,3,4,5].map(i => <Star key={i} fill="currentColor" size={14} />)}
                    </div>
                    <p className="text-xs font-bold text-slate-600 uppercase tracking-wider">97 Google Reviews</p>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>

          <div className="lg:w-1/2 relative hidden lg:block perspective-[1200px]">
            <div className="iso-container relative w-full aspect-square max-w-[500px] mx-auto">
              <div className="absolute inset-0 glass-panel rounded-[40px] border border-white shadow-2xl flex flex-col items-center justify-center p-8 z-20 iso-element">
                <div className="w-24 h-24 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-3xl flex items-center justify-center shadow-2xl mb-6 text-white animate-liquid-pulse">
                  <Flame size={48} fill="currentColor" />
                </div>
                <h3 className="text-3xl font-black text-slate-800 mb-2">Gas Safe</h3>
                <p className="text-slate-500 font-bold mb-8">Registered Engineers</p>
                
                <div className="space-y-3 w-full">
                  <div className="glass-panel rounded-2xl p-4 flex items-center gap-4 hover:translate-x-2 transition-transform duration-300">
                    <CheckCircle className="text-green-500 shrink-0" />
                    <span className="font-bold text-slate-700">Boiler Replacements</span>
                  </div>
                  <div className="glass-panel rounded-2xl p-4 flex items-center gap-4 hover:translate-x-2 transition-transform duration-300 delay-75">
                    <CheckCircle className="text-green-500 shrink-0" />
                    <span className="font-bold text-slate-700">Bathroom Refurbs</span>
                  </div>
                </div>
              </div>

              {/* Decorative Orbs */}
              <div className="absolute -top-12 -right-12 w-40 h-40 bg-yellow-400/30 rounded-[30px] blur-xl animate-float z-0"></div>
              <div className="absolute -bottom-10 -left-12 w-48 h-48 bg-blue-500/20 rounded-full blur-2xl animate-float-delayed z-0"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
