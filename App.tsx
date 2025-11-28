import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import WorkCards from './components/WorkCards';
import Training from './components/Training';
import Services from './components/Services';
import PortfolioCTA from './components/PortfolioCTA';
import ContactFooter from './components/ContactFooter';

const App: React.FC = () => {
  return (
    <div className="font-sans antialiased text-charcoal bg-offwhite selection:bg-gold selection:text-navy">
      <Navbar />
      <Hero />
      <About />
      <WorkCards />
      <Training />
      <Services />
      <PortfolioCTA />
      <ContactFooter />
    </div>
  );
};

export default App;