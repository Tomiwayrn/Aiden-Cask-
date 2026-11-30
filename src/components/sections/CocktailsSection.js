import React from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { cocktails } from '../../data/cocktails';

function CocktailCard({ cocktail }) {
  return (
    <article className="cocktail-card">
      <img className="cocktail-card-image" src={cocktail.image} alt={cocktail.name} />
      <div className="cocktail-card-content">
        <h3>{cocktail.name}</h3>
        <ul className="cocktail-ingredients" aria-label={`${cocktail.name} ingredients`}>
          {cocktail.requiredIngredients.map(({ name, amount }) => (
            <li key={name}>
              <span>{name}</span>
              <span>{amount}</span>
            </li>
          ))}
          <li>
            <span>Garnish</span>
            <span>{cocktail.garnish}</span>
          </li>
        </ul>
        <details className="cocktail-method">
          <summary>How to make it</summary>
          <p>{cocktail.method}</p>
        </details>
      </div>
    </article>
  );
}

export default function CocktailsSection() {
  const sectionRef = React.useRef(null);

  useGSAP(() => {
    const section = sectionRef.current;
    const motionPreferences = gsap.matchMedia();

    motionPreferences.add('(prefers-reduced-motion: no-preference)', () => {
      section.querySelectorAll('.section-heading, .cocktail-card-content').forEach((textBlock) => {
        gsap.fromTo(
          textBlock,
          { autoAlpha: 0, y: 14 },
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.8,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: textBlock,
              start: 'top 88%',
              once: true,
            },
          }
        );
      });
    });

    return () => motionPreferences.revert();
  }, { scope: sectionRef });

  return (
    <section
      className="cocktails-section"
      id="cocktails"
      aria-labelledby="cocktails-title"
      ref={sectionRef}
    >
      <div className="cocktails-section-inner">
        <div className="section-heading">
          <h2 id="cocktails-title">The classics</h2>
          <p>Four enduring cocktails, thoughtfully made.</p>
        </div>
        <div className="cocktail-grid">
          {cocktails.map((cocktail) => (
            <CocktailCard key={cocktail.id} cocktail={cocktail} />
          ))}
        </div>
      </div>
    </section>
  );
}
