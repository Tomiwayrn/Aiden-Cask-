import React from 'react';
import Hero from '../components/sections/Hero';
import AboutSection from '../components/sections/AboutSection';
import CocktailsSection from '../components/sections/CocktailsSection';
import ContactSection from '../components/sections/ContactSection';
import leaf from '../assests/images/cocktail-left-leaf.png';
import footerDrinks from '../assests/images/footer-drinks.png';
import instagramIcon from '../assests/images/insta.png';
import facebookIcon from '../assests/images/fb.png';
import xIcon from '../assests/images/x.png';

function Home() {
  return (
    <>
      <main>
        <Hero />
        <CocktailsSection />
        <AboutSection />
        <ContactSection />
      </main>
      <footer className="site-footer" aria-labelledby="footer-title">
        <div className="site-footer-inner">
          <div className="footer-details">
            <h2 id="footer-title">Where to Find Us</h2>
            <div className="footer-info">
              <section className="footer-info-group" aria-labelledby="footer-location-title">
                <h3 id="footer-location-title">Visit our store</h3>
                <address>456, Raq Blvd. #404,<br />Los Angeles, CA 90210</address>
              </section>

              <section className="footer-info-group" aria-labelledby="footer-contact-title">
                <h3 id="footer-contact-title">Contact us</h3>
                <a href="tel:+15559876543">(555) 987-6543</a>
                <a href="mailto:hello@jsmcocktail.com">hello@jsmcocktail.com</a>
              </section>

              <section className="footer-info-group" aria-labelledby="footer-hours-title">
                <h3 id="footer-hours-title">Open every day</h3>
                <ul className="footer-hours">
                  <li>Mon-Thu: 11:00am - 12am</li>
                  <li>Fri: 11:00am - 2am</li>
                  <li>Sat: 9:00am - 2am</li>
                  <li>Sun: 9:00am - 1am</li>
                </ul>
              </section>
            </div>

            <section className="footer-social" aria-labelledby="footer-social-title">
              <h3 id="footer-social-title">Socials</h3>
              <div className="footer-social-links">
                <span><img src={instagramIcon} alt="Instagram" /></span>
                <span><img src={xIcon} alt="X" /></span>
                <span><img src={facebookIcon} alt="Facebook" /></span>
              </div>
              <p className="footer-social-note">Social profile links can be added when the account URLs are ready.</p>
            </section>
          </div>

          <div className="footer-artwork" aria-hidden="true">
            <img className="footer-artwork-leaf" src={leaf} alt="" />
            <img className="footer-artwork-drinks" src={footerDrinks} alt="" />
          </div>
        </div>
      </footer>
    </>
  );
}

export default Home;
