import React from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';

const margaritaImage = `${process.env.PUBLIC_URL}/images/magarita.webp`;
const leaf = `${process.env.PUBLIC_URL}/images/cocktail-left-leaf.webp`;
const downArrow = `${process.env.PUBLIC_URL}/images/arrow.png`;

const Hero = () => {
  useGSAP(() => {
    gsap.fromTo(
      '.hero-title',
      { y: 36, opacity: 0 },
      { y: 0, opacity: 1, duration: 1.1, ease: 'power3.out' }
    );
    gsap.fromTo(
      '.hero-cocktail',
      { y: 28, scale: 0.96, opacity: 0 },
      { y: 0, scale: 1, opacity: 1, duration: 1.25, delay: 0.18, ease: 'power3.out' }
    );

    gsap.timeline({
      scrollTrigger: {
        trigger: '.hero-section',
        start: 'top top',
        end: '+=110%',
        scrub: true,
        pin: true,
        anticipatePin: 1,
        invalidateOnRefresh: true,
      },
    })
      .to('.hero-title', {
        y: '-18%',
        scale: 1.12,
        ease: 'none',
      }, 0)
      .to('.hero-title-text', {
        opacity: 0.15,
        ease: 'none',
      }, 0)
      .to('.hero-cocktail', {
        y: '-24%',
        scale: 0.9,
        ease: 'none',
      }, 0)
      .to('.hero-copy', {
        y: '-30%',
        opacity: 0,
        ease: 'none',
      }, 0)
      .to('.hero-leaf-left', {
        x: '-40%',
        y: '30%',
        rotation: -18,
        ease: 'none',
      }, 0)
      .to('.hero-leaf-right', {
        x: '40%',
        y: '-22%',
        rotation: 20,
        ease: 'none',
      }, 0)
      .to('.hero-scroll-cue', {
        opacity: 0,
        y: 16,
        ease: 'none',
      }, 0);
  }, []);

  return (
    <section className="image-container hero-section" id="home" aria-labelledby="hero-title">
      <div className="hero-inner">
        <h1 className="hero-title" id="hero-title">
          <span className="hero-title-text">MARGARITA</span>
        </h1>

        <div className="hero-visual">
          <img className="hero-cocktail" src={margaritaImage} alt="A freshly poured Margarita cocktail" />
        </div>

        <div className="hero-copy-layout">
          <div className="hero-copy hero-copy-left">
            <p>A citrus classic</p>
            <span>bright lime, a salted rim and a smooth tequila pour</span>
          </div>

          <div className="hero-copy hero-copy-right">
            <p>Made for golden hour</p>
            <span>tart, balanced and best enjoyed slowly.</span>
            <a className="hero-copy-link" href="#cocktails">View cocktails</a>
          </div>
        </div>

        <img className="hero-leaf-left" src={leaf} alt="" aria-hidden="true" />
        <img className="hero-leaf-right" src={leaf} alt="" aria-hidden="true" />
        <a className="hero-scroll-cue" href="#cocktails" aria-label="Scroll to cocktails">
          <img src={downArrow} alt="" aria-hidden="true" />
        </a>
      </div>
    </section>
  );
};

export default Hero;
