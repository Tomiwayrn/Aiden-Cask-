import React from 'react';
import { Box, Button } from '@mui/material';
import logo from '../assests/images/logo.svg';

export default function NavBar() {
  return (
    <Box
      component="nav"
      aria-label="Main navigation"
      sx={{
        // Keeps the background spanning the full width of the screen
        width: '100%',
        position: 'absolute',
        top: 0,
        left: 0,
        zIndex: 1100,
        backgroundColor: "transparent",
        backdropFilter: 'blur(12px)',
        border: "none",
        boxSizing: 'border-box',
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
          px: { xs: 2, md: 3 },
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
            gap: { xs: 1, md: 4 },
          }}
        >
          <Button
            component="a"
            href="#mixer"
            color="inherit"
             className='nav-link'
            sx={{
              textTransform: 'none',
              color: '#ffffff',
              fontFamily: '"Averia Serif Libre", serif',
              fontWeight: 500,
              fontSize: 15
            }}
          >
            Mixer
          </Button>
          <Button
            component="a"
            href="#cocktails"
            color="inherit"
            className='nav-link'
             sx={{
              textTransform: 'none',
              color: '#ffffff',
              fontFamily: '"Averia Serif Libre", serif',
              fontWeight: 500,
              fontSize: 15
            }}
          >
            Cocktails
          </Button>
          <Button
            component="a"
            href="#about"
            color="inherit"
            className="nav-link"
            sx={{
              textTransform: 'none',
              color: '#ffffff',
              fontFamily: '"Averia Serif Libre", serif',
              fontSize: { xs: 13, md: 15 },
              display: { xs: 'none', md: 'inline-flex' },
            }}
          >
            About
          </Button>
          <Button
            component="a"
            href="#contact"
            color="inherit"
            className="nav-link"
            sx={{
              textTransform: 'none',
              color: '#ffffff',
              fontFamily: '"Averia Serif Libre", serif',
              fontSize: { xs: 13, md: 15 },
              display: { xs: 'none', md: 'inline-flex' },
            }}
          >
            Contact
          </Button>
        </Box>
      </Box>
    </Box>
  );
}