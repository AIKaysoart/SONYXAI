import React from 'react';
import { SERVICES } from '../constants';

const Services: React.FC = () => {
  return (
    <section id="services" className="py-24 bg-[#051525] text-offwhite">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-gold text-sm font-bold tracking-[0.2em] uppercase mb-4">What I Do</h2>
          <h3 className="text-4xl md:text-5xl font-serif font-bold text-white">Services Offered</h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {SERVICES.map((service, idx) => {
            const Icon = service.icon;
            return (
              <div 
                key={idx}
                className="group relative p-8 bg-navy border border-white/5 overflow-hidden transition-all duration-300 hover:transform hover:-translate-y-2"
              >
                {/* Hover Glow Effect */}
                <div className="absolute inset-0 bg-gradient-to-br from-teal/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                
                <div className="relative z-10">
                  <div className="w-14 h-14 bg-white/5 rounded-full flex items-center justify-center mb-6 group-hover:bg-gold group-hover:text-navy transition-all duration-300">
                    <Icon size={28} className="text-teal group-hover:text-navy" />
                  </div>
                  
                  <h4 className="text-xl font-bold mb-4 font-serif text-white group-hover:text-gold transition-colors">
                    {service.title}
                  </h4>
                  
                  <p className="text-gray-400 text-sm leading-relaxed border-t border-white/10 pt-4 group-hover:border-gold/20 group-hover:text-gray-300">
                    {service.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Services;