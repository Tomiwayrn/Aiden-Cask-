import React from 'react';
import Hero from '../components/sections/Hero';
import { cocktails } from '../data/cocktails';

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

function Home() {
  return (
    <>
      <main>
        <Hero />
        <section className="cocktails-section" id="cocktails" aria-labelledby="cocktails-title">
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
        <section className="about-section" id="about" aria-labelledby="about-title">
          <div className="about-content">
            <h2 id="about-title">A good drink starts with what you have.</h2>
            <p>
              Browse a few enduring cocktail recipes and discover a classic you can make.
            </p>
            <a className="about-link" href="#cocktails">Find your next pour</a>
          </div>
          <img src={require('../assests/images/footer-drinks.png')} alt="" />
        </section>
        <section className="contact-section" id="contact" aria-labelledby="contact-title">
          <div className="contact-copy">
            <h2 id="contact-title">A little more to pour over.</h2>
            <p>Leave your email form ready for a future recipe newsletter connection.</p>
          </div>
          <NewsletterForm />
        </section>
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
