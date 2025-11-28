import React from 'react';

const About: React.FC = () => {
  return (
    <section id="about" className="py-24 bg-offwhite">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto text-center mb-16">
          <h2 className="text-gold text-sm font-bold tracking-[0.2em] uppercase mb-4">About Me</h2>
          <h3 className="text-4xl md:text-5xl font-serif font-bold text-navy mb-8">
            The Intersection of <span className="italic text-teal">Creativity</span> & Technology
          </h3>
          <div className="w-24 h-1 bg-gold mx-auto mb-12"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div className="order-2 md:order-1 space-y-6 text-charcoal/80 text-lg leading-relaxed">
            <p>
              I am <span className="font-bold text-navy">King Solomon</span>, the creative force behind <span className="font-bold text-navy">SONYX AI</span>. With a deep passion for technological innovation, I specialize in producing cutting-edge AI animations, avatars, music visuals, and experimental digital art. My mission is to bridge the gap between human creativity and machine intelligence.
            </p>
            <p>
              Beyond creation, I am a dedicated educator and consultant. I have trained <span className="font-bold text-teal">over 100 students</span> and partnered with organizations like <span className="font-bold text-navy">Tell It Moms</span>, <span className="font-bold text-navy">Mount Zion Church Media Team</span>, and <span className="font-bold text-navy">GTech Solutions</span> to integrate AI tools into their media workflows. Whether building immersive web apps or coaching creative teams, I unlock the potential of the future, today.
            </p>
          </div>

          <div className="order-1 md:order-2 flex justify-center">
            <div className="relative">
              <div className="absolute inset-0 border-2 border-gold translate-x-4 translate-y-4 rounded-sm"></div>
              <div className="relative bg-navy p-1">
                 {/* Placeholder for a portrait - using an abstract luxury tech image */}
                 <img 
                  src="https://picsum.photos/seed/tech/600/600?grayscale" 
                  alt="King Solomon - AI Creative" 
                  className="w-full max-w-md h-auto rounded-sm object-cover shadow-2xl filter brightness-90 contrast-125"
                 />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;