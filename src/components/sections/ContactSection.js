import React from 'react';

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
  return (
    <section className="contact-section" id="contact" aria-labelledby="contact-title">
      <div className="contact-copy">
        <h2 id="contact-title">A little more to pour over.</h2>
        <p>Leave your email form ready for a future recipe newsletter connection.</p>
      </div>
      <NewsletterForm />
    </section>
  );
}
