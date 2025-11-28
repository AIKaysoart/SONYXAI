import React from 'react';
import { PERSONAL_INFO } from '../constants';
import { ArrowRight, ExternalLink } from 'lucide-react';

const Hero: React.FC = () => {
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
    <section className="relative min-h-screen flex items-center justify-center bg-navy overflow-hidden">
      {/* Background Gradient & Effects */}
      <div className="absolute inset-0 bg-gradient-to-br from-navy via-[#051525] to-black opacity-90 z-0"></div>
      <div className="absolute top-0 right-0 w-1/2 h-1/2 bg-teal/10 blur-[120px] rounded-full pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 w-1/3 h-1/3 bg-gold/10 blur-[100px] rounded-full pointer-events-none"></div>

      <div className="container mx-auto px-6 relative z-10 text-center pt-20">
        
        {/* Badge */}
        <div className="inline-block mb-6 px-4 py-1 border border-gold/30 rounded-full animate-fade-in-up">
          <span className="text-gold text-xs font-bold tracking-[0.2em] uppercase">
            Creative Technologist
          </span>
        </div>

        {/* Main Headline */}
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-serif font-bold text-offwhite mb-6 leading-tight animate-fade-in-up [animation-delay:200ms]">
          Unlocking the <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal to-blue-400">Power of AI</span><br />
          for Content & Innovation
        </h1>

        {/* Subheadline */}
        <p className="max-w-2xl mx-auto text-gray-400 text-lg md:text-xl mb-10 leading-relaxed animate-fade-in-up [animation-delay:400ms]">
          I help professionals, organizations, and creatives integrate artificial intelligence into media production, content creation, and business workflows.
        </p>

        {/* Buttons */}
        <div className="flex flex-col md:flex-row items-center justify-center gap-4 animate-fade-in-up [animation-delay:600ms]">
          <a 
            href={PERSONAL_INFO.tiktok}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full md:w-auto px-8 py-4 bg-teal hover:bg-teal/90 text-navy font-bold rounded shadow-[0_0_20px_rgba(0,191,166,0.3)] transition-all flex items-center justify-center gap-2 group"
          >
             <ExternalLink size={18} />
             See My Works on TikTok
          </a>
          
          <a 
            href="#work"
            onClick={(e) => handleScroll(e, '#work')}
            className="w-full md:w-auto px-8 py-4 border border-offwhite text-offwhite hover:bg-offwhite hover:text-navy font-bold rounded transition-all cursor-pointer"
          >
            Explore Portfolio
          </a>

          <a 
            href="#contact"
            onClick={(e) => handleScroll(e, '#contact')}
            className="w-full md:w-auto px-8 py-4 bg-transparent text-gold font-bold hover:tracking-wider transition-all flex items-center gap-2 cursor-pointer"
          >
            Work With Me <ArrowRight size={18} />
          </a>
        </div>
      </div>
    </section>
  );
};

export default Hero;