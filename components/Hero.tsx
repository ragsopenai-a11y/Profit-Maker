import React from 'react';

interface HeroProps {
  onAiClick: () => void;
}

const Hero: React.FC<HeroProps> = ({ onAiClick }) => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Dynamic Background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-lime-500/10 rounded-full blur-[150px] animate-pulse"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-purple-500/10 rounded-full blur-[150px] animate-pulse"></div>
        <div className="absolute inset-0 opacity-[0.03]" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='80' height='80' viewBox='0 0 80 80' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M40 40c0-8.837 7.163-16 16-16s16 7.163 16 16-7.163 16-16 16-16-7.163-16-16zm-32 0c0-8.837 7.163-16 16-16s16 7.163 16 16-7.163 16-16 16-16-7.163-16-16z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`
        }}></div>
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-6 text-center">
        <div className="inline-block px-4 py-2 rounded-full bg-white/5 border border-white/10 text-lime-400 text-xs font-black tracking-[0.3em] uppercase mb-10">
          The Future of Digital Marketing
        </div>

        <h1 className="text-6xl md:text-[110px] leading-[0.9] font-black tracking-tighter mb-8">
          SKYROCKET YOUR <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-lime-400 via-white to-purple-400">
            DIGITAL FOOTPRINT
          </span>
        </h1>

        <p className="text-xl md:text-2xl text-gray-400 mb-12 max-w-3xl mx-auto leading-relaxed">
          Unlock unprecedented growth with ProfitMaker. We specialize in increasing views, followers, and organic reach across <span className="text-white font-bold">YouTube, Instagram, and Meta.</span>
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
          <a 
            href="https://wa.me/917795187616" 
            className="group relative px-10 py-5 bg-lime-500 text-black rounded-2xl font-black text-xl overflow-hidden transition-all hover:scale-105 hover:glow-lime"
          >
            START GROWING NOW
          </a>
          <button 
            onClick={onAiClick}
            className="px-10 py-5 bg-white/5 hover:bg-white/10 text-white border border-white/20 rounded-2xl font-black text-xl transition-all flex items-center gap-3"
          >
            <span className="text-purple-400">⚡</span> AI STRATEGY
          </button>
        </div>

        <div className="mt-24 grid grid-cols-2 md:grid-cols-4 gap-8 opacity-30">
          <BrandLogo name="Meta" />
          <BrandLogo name="YouTube" />
          <BrandLogo name="Instagram" />
          <BrandLogo name="Telegram" />
        </div>
      </div>
    </section>
  );
};

const BrandLogo = ({ name }: { name: string }) => (
  <div className="flex items-center justify-center gap-2 grayscale hover:grayscale-0 transition-all cursor-default">
    <div className="w-8 h-8 rounded bg-white/10 flex items-center justify-center font-bold text-xs">{name[0]}</div>
    <span className="font-bold tracking-widest text-sm uppercase">{name}</span>
  </div>
);

export default Hero;