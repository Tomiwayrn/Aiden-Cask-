import React from 'react';
import { Box, Button } from '@mui/material';
import logo from '../assests/images/logo.svg';

const navSections = [
  { id: 'cocktails', label: 'Cocktails' },
  { id: 'about', label: 'About' },
  { id: 'contact', label: 'Contact' },
];
const navSectionIds = navSections.map(({ id }) => id);
const scrambleCharacters = '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ#$%&';
const scrambleFrames = 12;

const navLinkStyles = {
  textTransform: 'none',
  color: 'var(--text-primary)',
  fontFamily: '"Averia Serif Libre", serif',
  fontSize: { xs: 13, sm: 14, md: 15 },
  minWidth: 0,
  minHeight: { xs: 44, md: 36 },
  px: { xs: 0.5, sm: 1, md: 2 },
  whiteSpace: 'nowrap',
  position: 'relative',
  borderRadius: '4px',
  backgroundColor: 'transparent',
  transition: 'color 180ms ease, transform 140ms ease',
  '& .nav-link-text': {
    position: 'relative',
    display: 'inline-block',
    whiteSpace: 'nowrap',
  },
  '& .nav-link-reserve': {
    visibility: 'hidden',
  },
  '& .nav-link-display': {
    position: 'absolute',
    inset: 0,
    display: 'block',
    overflow: 'hidden',
    whiteSpace: 'nowrap',
  },
  '@media (hover: hover) and (pointer: fine)': {
    '&:hover': {
      color: 'var(--text-nav-accent)',
      backgroundColor: 'transparent',
    },
  },
  '&[aria-current="location"]': {
    color: 'var(--text-nav-accent)',
    backgroundColor: 'transparent',
  },
  '&:focus-visible': {
    color: 'var(--text-nav-accent)',
    backgroundColor: 'transparent',
    outline: '2px solid var(--text-paragraph)',
    outlineOffset: '2px',
  },
  '&:active': {
    color: 'var(--text-nav-accent)',
    backgroundColor: 'transparent',
    transform: 'scale(0.96)',
  },
  '@media (prefers-reduced-motion: reduce)': {
    transition: 'color 100ms ease',
    '& .nav-scribble path': {
      opacity: 0,
      strokeDashoffset: 0,
      transition: 'opacity 100ms ease',
    },
    '&:hover .nav-scribble path, &:focus-visible .nav-scribble path, &[aria-current="location"] .nav-scribble path': {
      opacity: 1,
    },
    '&:active': {
      transform: 'none',
    },
  },
};

function ScrambleNavLink({ href, label, isActive }) {
  const [displayText, setDisplayText] = React.useState(label);
  const intervalRef = React.useRef(null);

  const clearScramble = React.useCallback(() => {
    if (intervalRef.current !== null) {
      window.clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
  }, []);

  const scrambleText = React.useCallback(() => {
    clearScramble();
    setDisplayText(label);

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }

    let frame = 0;
    intervalRef.current = window.setInterval(() => {
      frame += 1;
      const settledCharacters = Math.floor((frame / scrambleFrames) * label.length);
      const nextText = Array.from(label, (character, index) => {
        if (character === ' ' || index < settledCharacters) {
          return character;
        }

        const randomIndex = Math.floor(Math.random() * scrambleCharacters.length);
        return scrambleCharacters[randomIndex];
      }).join('');

      setDisplayText(nextText);
      if (frame >= scrambleFrames) {
        clearScramble();
        setDisplayText(label);
      }
    }, 28);
  }, [clearScramble, label]);

  React.useEffect(() => {
    if (isActive) {
      scrambleText();
    } else {
      clearScramble();
      setDisplayText(label);
    }
  }, [clearScramble, isActive, label, scrambleText]);

  React.useEffect(() => () => clearScramble(), [clearScramble]);

  return (
    <Button
      component="a"
      href={href}
      color="inherit"
      disableRipple
      className="nav-link"
      aria-label={label}
      aria-current={isActive ? 'location' : undefined}
      onMouseEnter={scrambleText}
      onFocus={scrambleText}
      sx={navLinkStyles}
    >
      <span className="nav-link-text" aria-hidden="true">
        <span className="nav-link-reserve">{label}</span>
        <span className="nav-link-display">{displayText}</span>
      </span>
    </Button>
  );
}

export default function NavBar() {
  const navRef = React.useRef(null);
  const [isVisible, setIsVisible] = React.useState(true);
  const [activeSection, setActiveSection] = React.useState(null);

  React.useEffect(() => {
    const heroSection = document.getElementById('home');
    if (!heroSection) {
      return undefined;
    }

    const updateVisibility = () => {
      const heroHasPassed = heroSection.getBoundingClientRect().bottom <= 0;
      const navigationHasFocus = navRef.current
        && navRef.current.contains(document.activeElement);
      setIsVisible(window.scrollY === 0 || heroHasPassed || navigationHasFocus);

      const activationLine = window.innerHeight * 0.4;
      const currentSection = navSectionIds.reduce((activeId, sectionId) => {
        const section = document.getElementById(sectionId);
        return section && section.getBoundingClientRect().top <= activationLine
          ? sectionId
          : activeId;
      }, null);
      setActiveSection((previousSection) => (
        previousSection === currentSection ? previousSection : currentSection
      ));
    };

    updateVisibility();
    window.addEventListener('scroll', updateVisibility, { passive: true });
    window.addEventListener('resize', updateVisibility);

    return () => {
      window.removeEventListener('scroll', updateVisibility);
      window.removeEventListener('resize', updateVisibility);
    };
  }, []);

  return (
    <Box
      component="nav"
      ref={navRef}
      aria-label="Main navigation"
      aria-hidden={!isVisible}
      sx={{
        // Keeps the background spanning the full width of the screen
        width: '100%',
        position: 'fixed',
        top: 0,
        left: 0,
        zIndex: 1100,
        backgroundColor: "transparent",
        backdropFilter: 'blur(12px)',
        border: "none",
        boxSizing: 'border-box',
        transform: isVisible ? 'translateY(0)' : 'translateY(-100%)',
        opacity: isVisible ? 1 : 0,
        visibility: isVisible ? 'visible' : 'hidden',
        pointerEvents: isVisible ? 'auto' : 'none',
        transition: isVisible
          ? 'transform 240ms ease, opacity 240ms ease, visibility 0s'
          : 'transform 240ms ease, opacity 240ms ease, visibility 0s 240ms',
      }}
    >
      {/* Inner container constraints the max-width and centers the contents */}
      <Box
        sx={{
          maxWidth: '1200px', // Adjust this value (e.g., 1000px, 1200px) to control how far apart they sit
          margin: '0 auto',   // Centers the navbar content on wide screens
          display: 'flex',
          flexDirection: 'row',
          justifyContent: 'space-between',
          alignItems: 'center',
          py: { xs: 0.5, md: 1 },
          px: { xs: 1, md: 3 },
          boxSizing: 'border-box',
          gap: { xs: 0, md: 0 },
        }}
      >
        {/* Clickable Logo Image */}
        <Box
          component="a"
          href="#home"
          sx={{
            display: 'inline-flex',
            alignItems: 'center',
            textDecoration: 'none',
          }}
        >
          <Box
            component="img"
            src={logo}
            alt="Logo"
            sx={{
              height: { xs: 35, md: 50 },
              width: 'auto',
              objectFit: 'contain',
            }}
          />
        </Box>

        {/* Nav Links */}
        <Box
          sx={{
            display: 'flex',
            flexDirection: "row",
            alignItems: 'center',
            gap: { xs: 0.25, sm: 2, md: 4 },
          }}
        >
          {navSections.map(({ id, label }) => (
            <ScrambleNavLink
              key={id}
              href={`#${id}`}
              label={label}
              isActive={activeSection === id}
            />
          ))}
        </Box>
      </Box>
    </Box>
  );
}