import React from 'react';
import { PERSONAL_INFO } from '../constants';
import { Mail, Phone, Facebook, Send } from 'lucide-react';

const ContactFooter: React.FC = () => {
  return (
    <footer id="contact" className="bg-charcoal text-offwhite pt-24 pb-12 border-t border-white/10">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          
          {/* Contact Info */}
          <div>
            <h2 className="text-gold text-sm font-bold tracking-[0.2em] uppercase mb-4">Get In Touch</h2>
            <h3 className="text-4xl font-serif font-bold mb-8">Let's Create Something Extraordinary</h3>
            <p className="text-gray-400 mb-10 max-w-md">
              Whether you need AI consulting, training for your team, or creative media production, I am ready to collaborate.
            </p>

            <div className="space-y-6">
              <a href={`mailto:${PERSONAL_INFO.email}`} className="flex items-center gap-4 group">
                <div className="w-12 h-12 bg-white/5 rounded-full flex items-center justify-center group-hover:bg-teal transition-colors">
                  <Mail size={20} />
                </div>
                <div>
                  <p className="text-xs text-gray-500 uppercase tracking-wider">Email</p>
                  <p className="text-lg font-medium group-hover:text-gold transition-colors">{PERSONAL_INFO.email}</p>
                </div>
              </a>

              <a href={`tel:${PERSONAL_INFO.phone}`} className="flex items-center gap-4 group">
                <div className="w-12 h-12 bg-white/5 rounded-full flex items-center justify-center group-hover:bg-teal transition-colors">
                  <Phone size={20} />
                </div>
                <div>
                  <p className="text-xs text-gray-500 uppercase tracking-wider">Phone</p>
                  <p className="text-lg font-medium group-hover:text-gold transition-colors">{PERSONAL_INFO.phone}</p>
                </div>
              </a>

              <a href={PERSONAL_INFO.facebook} target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 group">
                <div className="w-12 h-12 bg-white/5 rounded-full flex items-center justify-center group-hover:bg-teal transition-colors">
                  <Facebook size={20} />
                </div>
                <div>
                  <p className="text-xs text-gray-500 uppercase tracking-wider">Social</p>
                  <p className="text-lg font-medium group-hover:text-gold transition-colors">Facebook Profile</p>
                </div>
              </a>
            </div>
          </div>

          {/* Contact Form */}
          <div className="bg-white/5 p-8 md:p-10 rounded-sm border border-white/5">
            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs uppercase tracking-wider text-gold">Name</label>
                  <input type="text" className="w-full bg-charcoal border border-white/10 p-3 text-offwhite focus:border-teal outline-none transition-colors" placeholder="Your Name" />
                </div>
                <div className="space-y-2">
                  <label className="text-xs uppercase tracking-wider text-gold">Email</label>
                  <input type="email" className="w-full bg-charcoal border border-white/10 p-3 text-offwhite focus:border-teal outline-none transition-colors" placeholder="your@email.com" />
                </div>
              </div>
              
              <div className="space-y-2">
                <label className="text-xs uppercase tracking-wider text-gold">Subject</label>
                <select className="w-full bg-charcoal border border-white/10 p-3 text-offwhite focus:border-teal outline-none transition-colors">
                  <option>Consulting Inquiry</option>
                  <option>Training / Workshop</option>
                  <option>Creative Project</option>
                  <option>Other</option>
                </select>
              </div>

              <div className="space-y-2">
                <label className="text-xs uppercase tracking-wider text-gold">Message</label>
                <textarea rows={4} className="w-full bg-charcoal border border-white/10 p-3 text-offwhite focus:border-teal outline-none transition-colors" placeholder="Tell me about your project..."></textarea>
              </div>

              <button className="w-full py-4 bg-gold text-navy font-bold uppercase tracking-wider hover:bg-white transition-colors flex items-center justify-center gap-2">
                Send Message <Send size={16} />
              </button>
            </form>
          </div>
        </div>

        <div className="mt-20 pt-8 border-t border-white/10 text-center text-gray-600 text-sm">
          <p>&copy; {new Date().getFullYear()} SONYX AI. All Rights Reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default ContactFooter;