
import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Services from './components/Services';
import About from './components/About';
import Reviews from './components/Reviews';
import CTA from './components/CTA';
import Footer from './components/Footer';
import AiChatbot from './components/AiChatbot';

const App: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="relative min-h-screen">
      {/* Background Decor */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
        <div className="absolute top-[-10%] right-[-10%] w-[50vw] h-[50vw] bg-blue-500/5 rounded-full blur-[100px] animate-float"></div>
        <div className="absolute bottom-[-10%] left-[-10%] w-[40vw] h-[40vw] bg-cyan-400/5 rounded-full blur-[100px] animate-float-delayed"></div>
      </div>

      <Header scrolled={scrolled} />
      
      <main className="relative z-10">
        <Hero />
        <Services />
        <About />
        <Reviews />
        <CTA />
      </main>
      
      <Footer />

      {/* Floating AI Diagnostic Assistant */}
      <AiChatbot />
    </div>
  );
};

export default App;
