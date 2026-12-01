import React from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';

function NewsletterForm() {
  const [message, setMessage] = React.useState('');

  const handleSubmit = (event) => {
    event.preventDefault();
    setMessage('Sign-up is not connected yet. Your email was not saved or sent.');
  };

  return (
    <form className="newsletter-form" onSubmit={handleSubmit}>
      <label htmlFor="newsletter-email">Email address</label>
      <div className="newsletter-form-row">
        <input
          id="newsletter-email"
          name="email"
          type="email"
          autoComplete="email"
          placeholder="you@example.com"
          required
        />
        <button type="submit">Join the list</button>
      </div>
      <p className="form-note">The sign-up form is a starter and is not connected to a mailing list.</p>
      {message && <p className="form-status" role="status">{message}</p>}
    </form>
  );
}

export default function ContactSection() {
  const sectionRef = React.useRef(null);

  useGSAP(() => {
    const panel = sectionRef.current.querySelector('.newsletter-panel');
    const motionPreferences = gsap.matchMedia();

    motionPreferences.add('(prefers-reduced-motion: no-preference)', () => {
      const timeline = gsap.timeline({
        scrollTrigger: {
          trigger: panel,
          start: 'top 82%',
          once: true,
        },
      });

      timeline
        .fromTo(
          panel.querySelector('.newsletter-accent'),
          { scaleX: 0 },
          { scaleX: 1, duration: 0.85, ease: 'power3.out', immediateRender: false },
          0
        )
        .fromTo(
          panel.querySelector('.contact-copy'),
          { autoAlpha: 0, y: 24 },
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.7,
            ease: 'power3.out',
            immediateRender: false,
          },
          0.12
        )
        .fromTo(
          panel.querySelector('.newsletter-form'),
          { autoAlpha: 0, y: 24 },
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.7,
            ease: 'power3.out',
            immediateRender: false,
          },
          0.26
        );
    });

    return () => motionPreferences.revert();
  }, { scope: sectionRef });

  return (
    <section
      className="contact-section"
      id="contact"
      aria-labelledby="contact-title"
      ref={sectionRef}
    >
      <div className="newsletter-panel">
        <span className="newsletter-accent" aria-hidden="true" />
        <div className="contact-copy">
          <h2 id="contact-title">A little more to pour over.</h2>
          <p>Leave your email form ready for a future recipe newsletter connection.</p>
        </div>
        <NewsletterForm />
      </div>
    </section>
  );
}
