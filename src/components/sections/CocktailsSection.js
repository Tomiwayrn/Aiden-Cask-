import React from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { cocktails } from '../../data/cocktails';
import FlexCarousel from './FlexCarousel';

const cocktailItems = cocktails.map((cocktail) => ({
  src: cocktail.image,
  alt: `${cocktail.name} cocktail`,
  title: cocktail.name,
}));

export default function CocktailsSection() {
  const sectionRef = React.useRef(null);
  const [isCompactViewport, setIsCompactViewport] = React.useState(
    () => window.matchMedia('(max-width: 640px)').matches
  );
  const [activeCocktailIndex, setActiveCocktailIndex] = React.useState(0);
  const activeCocktail = cocktails[activeCocktailIndex] || cocktails[0];

  React.useEffect(() => {
    const compactViewport = window.matchMedia('(max-width: 640px)');
    const updateViewport = () => setIsCompactViewport(compactViewport.matches);

    if (typeof compactViewport.addEventListener === 'function') {
      compactViewport.addEventListener('change', updateViewport);
      return () => compactViewport.removeEventListener('change', updateViewport);
    }

    compactViewport.addListener(updateViewport);
    return () => compactViewport.removeListener(updateViewport);
  }, []);

  useGSAP(() => {
    const section = sectionRef.current;
    const motionPreferences = gsap.matchMedia();

    motionPreferences.add('(prefers-reduced-motion: no-preference)', () => {
      section.querySelectorAll('.section-heading, .cocktail-recipe-panel').forEach((textBlock) => {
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
      className="cocktails-section relative z-[21] scroll-mt-8 bg-black px-[clamp(1.25rem,5vw,5rem)] py-[clamp(2.5rem,5vw,4.5rem)] text-[var(--text-primary)]"
      id="cocktails"
      aria-labelledby="cocktails-title"
      ref={sectionRef}
    >
      <div className="mx-auto w-full max-w-[1240px]">
        <div className="section-heading">
          <h2 id="cocktails-title">The classics</h2>
          <p>Four enduring cocktails, thoughtfully made.</p>
        </div>
        <FlexCarousel
          items={cocktailItems}
          className="cocktail-flex-carousel"
          style={{ height: isCompactViewport ? 420 : 620 }}
          cardHeight={isCompactViewport ? 0.56 : 0.68}
          gap={12}
          fit={isCompactViewport ? 'portrait' : 'landscape'}
          maxVisibleItems={3}
          preset="liquid"
          tilt={isCompactViewport ? 0 : undefined}
          intro="rise"
          onChange={setActiveCocktailIndex}
          autoplay={false}
          captions
          captureWheel
        />
        <article className="cocktail-recipe-panel" aria-labelledby="active-cocktail-title">
          <h3 id="active-cocktail-title">{activeCocktail.name}</h3>
          <div className="cocktail-ingredients-group">
            <h4 className="cocktail-ingredients-heading">Ingredients</h4>
            <ul
              className="cocktail-ingredients"
              aria-label={`${activeCocktail.name} ingredients`}
            >
              {activeCocktail.requiredIngredients.map(({ name, amount }) => (
                <li key={name}>
                  <span>{name}</span>
                  <span>{amount}</span>
                </li>
              ))}
              <li>
                <span>Garnish</span>
                <span>{activeCocktail.garnish}</span>
              </li>
            </ul>
          </div>
        </article>
      </div>
    </section>
  );
}
