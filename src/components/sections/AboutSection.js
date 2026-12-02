import React from 'react';

const aboutDrinks = `${process.env.PUBLIC_URL}/images/about-drinks.webp`;

export default function AboutSection() {
  return (
    <section
      className="about-section relative z-[21] grid grid-cols-[minmax(0,1fr)_minmax(240px,0.8fr)] items-center gap-[clamp(1.5rem,5vw,4.5rem)] bg-transparent px-[clamp(1.25rem,6vw,6rem)] py-[clamp(2.5rem,5vw,4.5rem)] text-[var(--text-primary)] mobile:grid-cols-1"
      id="about"
      aria-labelledby="about-title"
    >
      <div className="about-content w-full max-w-[620px] justify-self-end">
        <h2 id="about-title">A good drink starts with what you have.</h2>
        <p className="ml-0">
          Browse a few enduring cocktail recipes and discover a classic you can make.
        </p>
        <a
          className="mt-6 inline-block font-semibold text-[var(--text-primary)] underline-offset-[0.25em] hover:text-[var(--text-paragraph)]"
          href="#cocktails"
        >
          Find your next pour
        </a>
      </div>
      <img
        className="block w-full max-w-[480px] max-h-[420px] justify-self-start object-contain mobile:max-h-[260px] mobile:justify-self-stretch"
        src={aboutDrinks}
        alt=""
      />
    </section>
  );
}
