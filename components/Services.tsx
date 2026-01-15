import React from 'react';

const Services: React.FC = () => {
  const services = [
    {
      title: "YouTube Engine",
      desc: "Go viral. We optimize hooks, thumbnails, and SEO to break the algorithm and rack up millions of views.",
      icon: "📺",
      color: "from-red-500/20"
    },
    {
      title: "Insta Dominance",
      desc: "Reel strategies that convert. We turn scrollers into followers and followers into loyal customers.",
      icon: "📸",
      color: "from-pink-500/20"
    },
    {
      title: "Meta Ads Scaling",
      desc: "ROI-focused campaigns. We handle high-budget spend with precision targeting for maximum conversion.",
      icon: "📈",
      color: "from-blue-500/20"
    },
    {
      title: "Telegram Community",
      desc: "Private channel growth and engagement scaling for specialized niches and direct marketing.",
      icon: "✈️",
      color: "from-sky-500/20"
    }
  ];

  return (
    <section id="services" className="py-32">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
          <div className="max-w-2xl">
            <h2 className="text-4xl md:text-6xl font-black mb-6 uppercase tracking-tighter italic">
              Our <span className="text-lime-500">Attack</span> Vectors
            </h2>
            <p className="text-xl text-gray-400">
              We don't just "manage" social media. We engineer results using data-driven psychological hooks and advanced algorithm exploitation.
            </p>
          </div>
          <div className="hidden lg:block text-lime-500 font-black text-8xl opacity-10">STRATEGY</div>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {services.map((service, idx) => (
            <div key={idx} className={`relative p-12 rounded-[2.5rem] bg-glass border border-white/5 overflow-hidden hover:border-lime-500/50 transition-all group cursor-default`}>
              <div className={`absolute top-0 right-0 w-48 h-48 bg-gradient-to-br ${service.color} to-transparent blur-3xl opacity-20 group-hover:opacity-100 transition-opacity`}></div>
              
              <div className="relative z-10">
                <div className="text-5xl mb-8 grayscale group-hover:grayscale-0 transition-all transform group-hover:-rotate-12">
                  {service.icon}
                </div>
                <h3 className="text-3xl font-black mb-4 uppercase">{service.title}</h3>
                <p className="text-gray-400 text-lg leading-relaxed mb-8">
                  {service.desc}
                </p>
                <div className="flex items-center gap-2 text-lime-500 font-bold uppercase tracking-widest text-sm">
                  <span>View Case Studies</span>
                  <span className="transform group-hover:translate-x-2 transition-transform">→</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;