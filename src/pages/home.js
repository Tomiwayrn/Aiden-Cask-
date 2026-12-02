import React from 'react';
import Hero from '../components/sections/Hero';
import AboutSection from '../components/sections/AboutSection';
import CocktailsSection from '../components/sections/CocktailsSection';
import ContactSection from '../components/sections/ContactSection';
import Footer from '../components/footer';

function Home() {
  return (
    <>
      <main>
        <Hero />
        <CocktailsSection />
        <AboutSection />
        <ContactSection />
      </main>
      <Footer />
    </>
  );
}

export default Home;
