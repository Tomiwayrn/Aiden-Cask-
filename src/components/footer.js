import React from 'react';
import FacebookIcon from '@mui/icons-material/Facebook';
import InstagramIcon from '@mui/icons-material/Instagram';
import XIcon from '@mui/icons-material/X';

export default function Footer() {
  return (
    <footer className="site-footer" aria-labelledby="footer-title">
      <div className="relative z-[1] mx-auto grid w-full max-w-[1200px] grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] items-center gap-[clamp(2rem,4vw,5rem)] min-h-[min(88svh,780px)] mobile:grid-cols-1 mobile:min-h-0 mobile:gap-8">
        <div className="footer-details relative z-[1] text-center">
          <h2 id="footer-title">Where to Find Us</h2>
          <div className="grid gap-[clamp(1.2rem,2vw,1.65rem)]">
            <section className="footer-info-group" aria-labelledby="footer-location-title">
              <h3 id="footer-location-title">Visit our store</h3>
              <address>12 Admiralty Way,<br />Lekki, Lagos 106104, Nigeria</address>
            </section>

            <section className="footer-info-group" aria-labelledby="footer-contact-title">
              <h3 id="footer-contact-title">Contact us</h3>
              <a href="tel:+2348012345678">+234 801 234 5678</a>
              <a href="mailto:hello@aidencask.com">hello@aidencask.com</a>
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

          <section className="footer-social mt-[clamp(1.4rem,2.4vw,2rem)]" aria-labelledby="footer-social-title">
            <h3 id="footer-social-title">Socials</h3>
            <div className="footer-social-links mx-auto flex w-fit items-center justify-center gap-[1.15rem]">
              <a href="https://www.instagram.com/" target="_blank" rel="noopener noreferrer" aria-label="Instagram, opens in a new tab">
                <InstagramIcon aria-hidden="true" />
              </a>
              <a href="https://x.com/" target="_blank" rel="noopener noreferrer" aria-label="X, opens in a new tab">
                <XIcon aria-hidden="true" />
              </a>
              <a href="https://www.facebook.com/" target="_blank" rel="noopener noreferrer" aria-label="Facebook, opens in a new tab">
                <FacebookIcon aria-hidden="true" />
              </a>
            </div>

          </section>
        </div>

      </div>
    </footer>
  );
}
