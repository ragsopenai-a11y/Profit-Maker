import React from 'react';

const Stats: React.FC = () => {
  const stats = [
    { label: 'Total Reach', value: '500M+', detail: 'Monthly impressions delivered' },
    { label: 'Growth rate', value: '120%', detail: 'Avg. increase for clients' },
    { label: 'Followers gained', value: '10M+', detail: 'Organic community growth' },
    { label: 'Retention', value: '94%', detail: 'Client satisfaction rate' },
  ];

  return (
    <section className="py-20 bg-gradient-to-b from-transparent via-white/5 to-transparent">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12">
          {stats.map((stat, idx) => (
            <div key={idx} className="flex flex-col items-center text-center p-8 bg-glass rounded-3xl hover:border-lime-500/30 transition-all group">
              <span className="text-5xl md:text-6xl font-black text-lime-500 mb-2 group-hover:scale-110 transition-transform">
                {stat.value}
              </span>
              <span className="text-lg font-bold uppercase tracking-widest text-white mb-2">
                {stat.label}
              </span>
              <span className="text-sm text-gray-500">
                {stat.detail}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Stats;