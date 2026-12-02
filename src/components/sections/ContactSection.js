import React from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { Button, TextField } from '@mui/material';

const contactFieldSx = {
  '& .MuiInputLabel-root, & .MuiInputLabel-root.MuiInputLabel-shrink': {
    position: 'static',
    transform: 'none',
    maxWidth: 'none',
    marginBottom: '0.7rem',
    color: 'var(--text-secondary)',
    fontFamily: 'inherit',
    fontSize: '0.82rem',
    fontWeight: 600,
    letterSpacing: '0.08em',
    lineHeight: 1.4,
    textTransform: 'uppercase',
  },
  '& .MuiOutlinedInput-root': {
    minHeight: { xs: 54, sm: 56 },
    borderRadius: '0.65rem',
    color: 'var(--text-primary)',
    backgroundColor: '#14120f',
    backgroundImage: 'linear-gradient(145deg, rgba(235, 211, 163, 0.045), transparent 62%)',
    transition: 'background-color 180ms ease, border-color 180ms ease, box-shadow 180ms ease',
    '& fieldset': {
      borderColor: 'rgba(235, 211, 163, 0.32)',
    },
    '&:hover fieldset': {
      borderColor: 'rgba(235, 211, 163, 0.58)',
    },
    '&.Mui-focused': {
      backgroundColor: '#1b1812',
      boxShadow: '0 0 0 3px rgba(235, 211, 163, 0.16), 0 10px 24px rgba(0, 0, 0, 0.2)',
    },
    '&.Mui-focused fieldset': {
      borderColor: 'var(--text-paragraph)',
      borderWidth: 1,
    },
  },
  '& .MuiOutlinedInput-input': {
    boxSizing: 'border-box',
    padding: '0.8rem 1rem',
    caretColor: 'var(--text-paragraph)',
    '&::placeholder': {
      color: '#b8aa8d',
      opacity: 1,
    },
  },
  '@media (prefers-reduced-motion: reduce)': {
    '& .MuiOutlinedInput-root': {
      transition: 'none',
    },
  },
};

const contactMessageSx = {
  ...contactFieldSx,
  '& .MuiOutlinedInput-root.MuiInputBase-multiline': {
    minHeight: { xs: 108, sm: 112 },
    padding: 0,
  },
  '& .MuiOutlinedInput-inputMultiline': {
    minHeight: { xs: 108, sm: 112 },
    padding: '0.8rem 1rem',
    boxSizing: 'border-box',
    resize: 'vertical',
  },
};

const contactSubmitSx = {
  position: 'relative',
  isolation: 'isolate',
  overflow: 'hidden',
  width: '100%',
  minHeight: { xs: 54, sm: 56 },
  marginTop: '0.75rem',
  padding: '0.8rem 1.25rem',
  border: '1px solid var(--text-paragraph)',
  borderRadius: '999px',
  color: '#17140e',
  backgroundColor: 'var(--text-paragraph)',
  fontFamily: 'inherit',
  fontSize: 'inherit',
  fontWeight: 600,
  letterSpacing: '0.02em',
  lineHeight: 'normal',
  textTransform: 'none',
  boxShadow: 'none',
  transition: 'background-color 180ms ease, transform 220ms cubic-bezier(0.16, 1, 0.3, 1), box-shadow 220ms ease',
  '&::before': {
    position: 'absolute',
    top: '-50%',
    left: '-25%',
    width: '45%',
    height: '200%',
    background: 'linear-gradient(100deg, transparent, rgba(255, 255, 255, 0.48), transparent)',
    content: '""',
    pointerEvents: 'none',
    transform: 'translateX(-150%) skewX(-20deg)',
    transition: 'transform 600ms cubic-bezier(0.16, 1, 0.3, 1)',
  },
  '& > span': {
    position: 'relative',
    zIndex: 1,
  },
  '&:hover': {
    backgroundColor: '#f3deb0',
    transform: 'translateY(-2px)',
    boxShadow: '0 8px 20px rgba(0, 0, 0, 0.28)',
  },
  '&:hover::before, &:focus-visible::before': {
    transform: 'translateX(380%) skewX(-20deg)',
  },
  '&:focus-visible': {
    outline: '2px solid var(--text-paragraph)',
    outlineOffset: '3px',
  },
  '&:active': {
    transform: 'translateY(0) scale(0.985)',
    boxShadow: '0 3px 10px rgba(0, 0, 0, 0.2)',
  },
  '@media (prefers-reduced-motion: reduce)': {
    transition: 'none',
    '&::before': {
      display: 'none',
    },
    '&:hover, &:active': {
      transform: 'none',
    },
  },
};

function NewsletterForm() {
  const [statusMessage, setStatusMessage] = React.useState('');

  const handleSubmit = (event) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const email = formData.get('email');
    const message = formData.get('message');
    const subject = `Website message from ${email}`;
    const body = `From: ${email}\n\n${message}`;
    const mailtoUrl = `mailto:hello@aidencask.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

    setStatusMessage('Opening your email app...');
    window.location.href = mailtoUrl;
  };

  return (
    <form className="newsletter-form" onSubmit={handleSubmit}>
      <div className="newsletter-form-fields">
        <TextField
          id="contact-email"
          label="Email address"
          name="email"
          type="email"
          autoComplete="email"
          placeholder="you@example.com"
          required
          fullWidth
          variant="outlined"
          InputLabelProps={{ shrink: true }}
          sx={contactFieldSx}
        />
        <TextField
          id="contact-message"
          label="Message"
          name="message"
          multiline
          rows={4}
          placeholder="Tell us how we can help..."
          required
          fullWidth
          variant="outlined"
          InputLabelProps={{ shrink: true }}
          sx={contactMessageSx}
        />
      </div>
      <Button
        type="submit"
        variant="contained"
        disableRipple
        sx={contactSubmitSx}
      >
        <span>Send message</span>
      </Button>
      {statusMessage && <p className="form-status" role="status">{statusMessage}</p>}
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
      className="contact-section relative z-[21] bg-transparent px-[clamp(1.25rem,6vw,6rem)] py-[clamp(2.5rem,5vw,4.5rem)] text-[var(--text-primary)]"
      id="contact"
      aria-labelledby="contact-title"
      ref={sectionRef}
    >
      <div className="newsletter-panel">
        <span className="newsletter-accent" aria-hidden="true" />
        <div className="contact-copy">
          <h2 id="contact-title">A little more to pour over.</h2>
          <p>Share your email and message with our team.</p>
        </div>
        <NewsletterForm />
      </div>
    </section>
  );
}
