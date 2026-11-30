import React from 'react';
import footerDrinks from '../../assests/images/footer-drinks.png';

export default function AboutSection() {
  return (
    <section className="about-section" id="about" aria-labelledby="about-title">
      <div className="about-content">
        <h2 id="about-title">A good drink starts with what you have.</h2>
        <p>
          Browse a few enduring cocktail recipes and discover a classic you can make.
        </p>
        <a className="about-link" href="#cocktails">Find your next pour</a>
      </div>
      <img src={footerDrinks} alt="" />
    </section>
  );
}
