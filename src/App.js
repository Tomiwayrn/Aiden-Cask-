import Home from './pages/home'
import NavBar from './components/navbar';
import { createTheme, ThemeProvider, CssBaseline } from '@mui/material';
import gsap from 'gsap';
import { SplitText } from 'gsap/SplitText';
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(SplitText, ScrollTrigger);

const theme = createTheme({
  components: {
    MuiCssBaseline: {
      styleOverrides: {
        body: {
           backgroundColor: '#000000',
          minHeight: '100vh',
        },
      },
    },
  },

   typography: {
    // Default font for the app (applies to <p> / body1, body2, buttons, etc.)
    fontFamily: "'Inter', sans-serif",
    
    // Specific font for <Typography variant="h3">
    h5: {
      fontFamily: "'DM Serif Display', serif",
    },
     h2: {
      fontFamily: "'DM Serif Display', serif",
    },
    // Optional: explicitly target body1 (standard <p> tag) if you want it separate from the app default
    body1: {
      fontFamily: "'Averia Serif Libre', sans-serif",
    }}
});

function App() {
  return (
    
    <ThemeProvider theme={theme}>
      <CssBaseline />
     <div className="App">
      <NavBar />
      <Home />
    </div>
    </ThemeProvider>
  );
}

export default App;
