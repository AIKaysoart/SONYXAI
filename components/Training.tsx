import React from 'react';
import { TRAINING_EXPERIENCE } from '../constants';
import { CheckCircle2 } from 'lucide-react';

const Training: React.FC = () => {
  const handleScroll = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const targetId = href.replace('#', '');
    const element = document.getElementById(targetId);
    if (element) {
      const headerOffset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.scrollY - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <section id="training" className="py-24 bg-offwhite">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-teal text-sm font-bold tracking-[0.2em] uppercase mb-4">Impact & Education</h2>
          <h3 className="text-4xl md:text-5xl font-serif font-bold text-navy">Training & Workshops</h3>
        </div>

        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">
          {TRAINING_EXPERIENCE.map((item, idx) => (
            <div 
              key={idx} 
              className="bg-white p-8 rounded-sm shadow-sm border-l-4 border-gold hover:shadow-xl transition-shadow duration-300"
            >
              <div className="flex items-start justify-between mb-4">
                <h4 className="text-xl font-bold text-navy">{item.organization}</h4>
                <CheckCircle2 className="text-teal" size={24} />
              </div>
              <span className="inline-block px-3 py-1 bg-navy/5 text-navy text-xs font-bold tracking-wider uppercase mb-4 rounded-full">
                {item.role}
              </span>
              <p className="text-charcoal/70 leading-relaxed">
                {item.description}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
            <p className="text-charcoal/60 mb-6 font-medium">Over 100+ students trained in AI technologies.</p>
            <a 
                href="#contact" 
                onClick={(e) => handleScroll(e, '#contact')}
                className="inline-block border-b-2 border-navy text-navy font-bold pb-1 hover:text-teal hover:border-teal transition-colors cursor-pointer"
            >
                Book a Training Session
            </a>
        </div>
      </div>
    </section>
  );
};

export default Training;