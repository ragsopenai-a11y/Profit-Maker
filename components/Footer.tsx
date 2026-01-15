import React from 'react';
import Logo from './Logo';

const Footer: React.FC = () => {
  return (
    <footer className="py-20 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-start gap-20 mb-20">
          <div className="max-w-sm">
            <Logo className="mb-10" />
            <p className="text-gray-500 text-lg leading-relaxed">
              We empower elite brands and ambitious businesses to scale through algorithmic intelligence and viral strategy.
            </p>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-3 gap-16">
            <div>
              <h4 className="font-black uppercase tracking-[0.2em] text-xs text-white mb-8">Ecosystem</h4>
              <ul className="space-y-4 text-gray-500 font-medium">
                <li><a href="#" className="hover:text-lime-500 transition-colors">YouTube</a></li>
                <li><a href="#" className="hover:text-lime-500 transition-colors">Instagram</a></li>
                <li><a href="#" className="hover:text-lime-500 transition-colors">Meta Ads</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-black uppercase tracking-[0.2em] text-xs text-white mb-8">Consulting</h4>
              <ul className="space-y-4 text-gray-500 font-medium">
                <li><a href="#" className="hover:text-lime-500 transition-colors">Content Strategy</a></li>
                <li><a href="#" className="hover:text-lime-500 transition-colors">Lead Gen</a></li>
                <li><a href="#" className="hover:text-lime-500 transition-colors">AI Scaling</a></li>
              </ul>
            </div>
            <div className="col-span-2 md:col-span-1">
              <h4 className="font-black uppercase tracking-[0.2em] text-xs text-white mb-8">Connect</h4>
              <p className="text-gray-500 mb-2">Mumbai, India</p>
              <p className="text-lime-500 font-bold">wa.me/917795187616</p>
            </div>
          </div>
        </div>

        <div className="pt-10 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6 text-gray-600 text-sm font-bold uppercase tracking-widest">
          <p>© 2024 PROFITMAKER DIGITAL CONSULTANTS.</p>
          <div className="flex gap-10">
            <a href="#" className="hover:text-white transition-colors">Privacy</a>
            <a href="#" className="hover:text-white transition-colors">Terms</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;