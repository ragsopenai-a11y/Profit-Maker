import React from 'react';

const Contact: React.FC = () => {
  return (
    <section id="contact" className="py-32">
      <div className="max-w-7xl mx-auto px-6">
        <div className="bg-gradient-to-br from-lime-500 to-lime-600 rounded-[3rem] p-12 md:p-24 text-black relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-96 h-96 bg-white/10 rounded-full -mr-20 -mt-20 blur-3xl animate-pulse"></div>
          
          <div className="relative z-10 flex flex-col items-center text-center max-w-4xl mx-auto">
            <h2 className="text-5xl md:text-8xl font-black tracking-tighter mb-8 leading-[0.9]">
              STOP BLENDING IN.<br />
              <span className="text-white">START DOMINATING.</span>
            </h2>
            <p className="text-xl md:text-2xl font-bold mb-12 opacity-80">
              Your business deserves to be seen by millions. Let our expert consultants build your custom roadmap to digital superiority.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-6 w-full justify-center">
              <a 
                href="https://wa.me/917795187616" 
                className="bg-black text-white px-12 py-6 rounded-2xl font-black text-2xl hover:bg-neutral-900 transition-all shadow-2xl flex items-center justify-center gap-4 group/btn"
              >
                BOOK FREE AUDIT
                <span className="group-hover/btn:translate-x-2 transition-transform">🚀</span>
              </a>
              <div className="flex items-center justify-center gap-4 bg-white/20 backdrop-blur-md px-10 py-6 rounded-2xl border border-white/30">
                <div className="text-left">
                  <div className="text-xs font-black uppercase opacity-60">Call us directly</div>
                  <div className="text-xl font-black">+91 7795187616</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;