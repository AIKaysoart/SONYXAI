import React from 'react';
import { PERSONAL_INFO } from '../constants';
import { Play, FolderOpen } from 'lucide-react';

const PortfolioCTA: React.FC = () => {
  return (
    <section className="py-20 bg-gradient-to-r from-teal to-[#008f7a] text-white">
      <div className="container mx-auto px-6 text-center">
        <h2 className="text-3xl md:text-4xl font-serif font-bold mb-8">Ready to see the future of creativity?</h2>
        <div className="flex flex-col md:flex-row justify-center gap-6">
          <a 
            href={PERSONAL_INFO.tiktok}
            target="_blank"
            rel="noopener noreferrer"
            className="px-10 py-5 bg-navy text-white hover:bg-white hover:text-navy font-bold rounded shadow-xl transition-all flex items-center justify-center gap-3"
          >
            <Play size={20} fill="currentColor" /> View TikTok Portfolio
          </a>
          <a 
            href={PERSONAL_INFO.drive}
            className="px-10 py-5 bg-transparent border-2 border-white text-white hover:bg-white hover:text-teal font-bold rounded transition-all flex items-center justify-center gap-3"
          >
            <FolderOpen size={20} /> Open Google Drive Portfolio
          </a>
        </div>
      </div>
    </section>
  );
};

export default PortfolioCTA;