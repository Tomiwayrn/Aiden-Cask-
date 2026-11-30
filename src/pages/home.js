import React from 'react';
import Hero from '../components/sections/Hero';
import AboutSection from '../components/sections/AboutSection';
import CocktailsSection from '../components/sections/CocktailsSection';
import ContactSection from '../components/sections/ContactSection';

function Home() {
  return (
    <>
      <main>
        <Hero />
        <CocktailsSection />
        <AboutSection />
        <ContactSection />
      </main>
      <footer className="site-footer">
        <a href="#home" className="footer-brand">Aiden Cask</a>
        <p>Good company. Thoughtful cocktails.</p>
        <div className="footer-social">
          <span>Instagram</span>
          <span>Facebook</span>
          <span>X</span>
          <p>Social profile links can be added when the account URLs are ready.</p>
        </div>
      </footer>
    </>
  );
}

export default Home;
