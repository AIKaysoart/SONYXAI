import React from 'react';
import { WORK_CATEGORIES, PERSONAL_INFO } from '../constants';
import { ArrowUpRight } from 'lucide-react';

const WorkCards: React.FC = () => {
  return (
    <section id="work" className="py-24 bg-navy text-offwhite relative">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16">
          <div>
            <h2 className="text-gold text-sm font-bold tracking-[0.2em] uppercase mb-4">Portfolio</h2>
            <h3 className="text-4xl md:text-5xl font-serif font-bold">Selected Works</h3>
          </div>
          <div className="mt-6 md:mt-0 flex gap-4">
            <a 
              href={PERSONAL_INFO.tiktok}
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3 border border-teal text-teal hover:bg-teal hover:text-navy transition-colors rounded-sm text-sm font-medium"
            >
              TikTok Portfolio
            </a>
            <a 
              href={PERSONAL_INFO.drive}
              className="px-6 py-3 border border-offwhite text-offwhite hover:bg-offwhite hover:text-navy transition-colors rounded-sm text-sm font-medium"
            >
              Google Drive
            </a>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {WORK_CATEGORIES.map((cat, idx) => (
            <div 
              key={idx} 
              className="group bg-[#0D2B4A] border border-white/5 p-8 hover:border-gold/50 transition-all duration-500 hover:-translate-y-2"
            >
              <div className="w-12 h-12 bg-teal/10 rounded-full flex items-center justify-center mb-6 group-hover:bg-gold/20 transition-colors">
                <span className="text-teal group-hover:text-gold font-serif text-xl font-bold">0{idx + 1}</span>
              </div>
              <h4 className="text-xl font-bold mb-4 font-serif">{cat.title}</h4>
              <ul className="space-y-2 mb-6">
                {cat.items.map((item, i) => (
                  <li key={i} className="text-gray-400 text-sm flex items-center gap-2">
                    <span className="w-1 h-1 bg-gold rounded-full"></span> {item}
                  </li>
                ))}
              </ul>
              <div className="w-full h-[1px] bg-white/10 group-hover:bg-gold/30 transition-colors"></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WorkCards;