import React, { useState } from 'react';
import { generateGrowthStrategy } from '../services/geminiService';

interface AiStrategyModalProps {
  onClose: () => void;
}

const AiStrategyModal: React.FC<AiStrategyModalProps> = ({ onClose }) => {
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [businessType, setBusinessType] = useState('');
  const [platform, setPlatform] = useState('Instagram');
  const [result, setResult] = useState<any>(null);

  const handleGenerate = async () => {
    if (!businessType) return;
    setLoading(true);
    try {
      const data = await generateGrowthStrategy(businessType, platform);
      setResult(data);
      setStep(3);
    } catch (err) {
      console.error(err);
      alert("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-6">
      <div 
        className="absolute inset-0 bg-black/90 backdrop-blur-md"
        onClick={onClose}
      ></div>
      
      <div className="relative w-full max-w-2xl bg-[#0a0a0a] border border-white/10 rounded-[2.5rem] overflow-hidden shadow-2xl">
        <div className="p-10 md:p-16">
          {step === 1 && (
            <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
              <div className="inline-flex items-center gap-2 text-purple-400 font-black text-xs uppercase tracking-widest mb-6">
                <span className="w-2 h-2 rounded-full bg-purple-500 animate-pulse"></span>
                ProfitMaker Intelligence Engine
              </div>
              <h2 className="text-4xl font-black mb-8 uppercase tracking-tighter">
                What is your <span className="text-lime-500">Business?</span>
              </h2>
              <input 
                autoFocus
                type="text" 
                placeholder="e.g. Luxury Real Estate, Tech Startup, Gym..."
                className="w-full bg-white/5 border border-white/10 rounded-2xl p-6 text-xl focus:outline-none focus:border-lime-500/50 transition-colors mb-10"
                value={businessType}
                onChange={(e) => setBusinessType(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && businessType && setStep(2)}
              />
              <button 
                disabled={!businessType}
                onClick={() => setStep(2)}
                className="w-full bg-lime-500 text-black py-6 rounded-2xl font-black text-xl hover:bg-lime-600 transition-all disabled:opacity-30 shadow-xl shadow-lime-500/10"
              >
                NEXT STEP
              </button>
            </div>
          )}

          {step === 2 && (
            <div className="animate-in fade-in slide-in-from-right-4 duration-500">
              <h2 className="text-4xl font-black mb-10 uppercase tracking-tighter">
                Choose Your <span className="text-purple-400">Battleground</span>
              </h2>
              <div className="grid grid-cols-2 gap-4 mb-10">
                {['Instagram', 'YouTube', 'Meta Ads', 'Telegram'].map((p) => (
                  <button 
                    key={p}
                    onClick={() => setPlatform(p)}
                    className={`p-6 rounded-2xl border font-bold text-lg transition-all ${
                      platform === p ? 'border-purple-500 bg-purple-500/10 text-white' : 'border-white/10 bg-white/5 text-gray-500'
                    }`}
                  >
                    {p}
                  </button>
                ))}
              </div>
              <div className="flex gap-4">
                <button 
                  onClick={() => setStep(1)}
                  className="flex-1 border border-white/10 text-white py-6 rounded-2xl font-black text-xl hover:bg-white/5"
                >
                  BACK
                </button>
                <button 
                  onClick={handleGenerate}
                  disabled={loading}
                  className="flex-[2] bg-purple-500 text-white py-6 rounded-2xl font-black text-xl hover:bg-purple-600 transition-all flex items-center justify-center gap-3"
                >
                  {loading ? (
                    <div className="w-6 h-6 border-4 border-white/20 border-t-white rounded-full animate-spin"></div>
                  ) : 'GENERATE STRATEGY'}
                </button>
              </div>
            </div>
          )}

          {step === 3 && result && (
            <div className="animate-in fade-in zoom-in-95 duration-500">
              <div className="bg-lime-500/10 border border-lime-500/20 rounded-2xl p-6 mb-8">
                <h3 className="text-lime-500 font-black text-xs uppercase tracking-widest mb-2">Strategy Title</h3>
                <div className="text-2xl font-black uppercase text-white leading-tight">{result.strategyTitle}</div>
              </div>
              
              <div className="mb-10">
                <h4 className="text-gray-500 font-bold uppercase text-[10px] tracking-widest mb-4">Core Growth Hook</h4>
                <p className="text-xl font-bold italic text-white/90">"{result.coreHook}"</p>
              </div>

              <div className="space-y-6 mb-12">
                {result.steps.map((s: any, i: number) => (
                  <div key={i} className="flex gap-6 items-start">
                    <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center font-black text-purple-500 shrink-0">
                      {i + 1}
                    </div>
                    <div>
                      <div className="text-xs font-black uppercase text-gray-500 mb-1">{s.phase}</div>
                      <div className="text-gray-300 font-medium leading-relaxed">{s.action}</div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="p-6 rounded-2xl bg-white/5 border-l-4 border-purple-500 mb-10">
                <div className="text-xs font-black uppercase text-purple-500 mb-2">Projected Outcome</div>
                <p className="text-gray-300 text-sm font-bold uppercase tracking-wide">{result.projectedOutcome}</p>
              </div>

              <div className="flex gap-4">
                <a 
                  href="https://wa.me/917795187616" 
                  className="flex-1 bg-lime-500 text-black py-5 rounded-2xl font-black text-center"
                >
                  EXECUTE THIS PLAN
                </a>
                <button 
                  onClick={() => setStep(1)}
                  className="flex-1 bg-white/10 text-white py-5 rounded-2xl font-black"
                >
                  NEW AUDIT
                </button>
              </div>
            </div>
          )}
        </div>

        <button 
          onClick={onClose}
          className="absolute top-8 right-8 text-gray-600 hover:text-white transition-colors"
        >
          <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
        </button>
      </div>
    </div>
  );
};

export default AiStrategyModal;