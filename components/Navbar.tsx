import React, { useState, useEffect } from 'react';
import Logo from './Logo';

interface NavbarProps {
  onAiClick: () => void;
}

const Navbar: React.FC<NavbarProps> = ({ onAiClick }) => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
      scrolled ? 'bg-black/80 backdrop-blur-xl py-3 border-b border-white/5' : 'bg-transparent py-8'
    }`}>
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <Logo />
        
        <div className="hidden md:flex items-center gap-10 text-sm font-bold uppercase tracking-wider">
          <a href="#services" className="hover:text-lime-500 transition-colors">Services</a>
          <button 
            onClick={onAiClick}
            className="flex items-center gap-2 px-5 py-2 rounded-full border border-purple-500/30 bg-purple-500/5 text-purple-300 hover:bg-purple-500/20 transition-all"
          >
            <div className="w-2 h-2 rounded-full bg-purple-500 animate-ping"></div>
            AI Strategy
          </button>
          <a 
            href="https://wa.me/917795187616" 
            className="bg-lime-500 hover:bg-lime-600 text-black px-6 py-2.5 rounded-xl transition-all transform hover:scale-105 active:scale-95 shadow-xl shadow-lime-500/20"
          >
            Get Expert Quote
          </a>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;