'use client';
import { createTheme } from '@mui/material/styles';


// Augment the palette to include an ochre color
declare module '@mui/material/styles' {
  interface Palette {
    gold: Palette['primary'];
  }

  interface PaletteOptions {
    gold?: PaletteOptions['primary'];
  }
}

// Update the Button's color options to include an ochre option
declare module '@mui/material/Button' {
  interface ButtonPropsColorOverrides {
    gold: true;
  }
}

const theme = createTheme({
  typography: {
    fontFamily: 'var(--font-source-sans)',
    h1: { fontFamily: 'var(--font-playfair)' },
    h2: { fontFamily: 'var(--font-playfair)' },
    h3: { fontFamily: 'var(--font-playfair)' },
    h4: { fontFamily: 'var(--font-playfair)' },
    h5: { fontFamily: 'var(--font-playfair)' },
    h6: { fontFamily: 'var(--font-playfair)' },
  },
  palette: {
    mode: 'dark',
    gold: {
      main: '#ffc800',
      light: '#ffd54f',
      dark: '#e6a800',
      contrastText: '#0a0a0a',
    },
    background: {
      default: '#0a0a0a',
      paper: '#141414',
    },
    text: {
      primary: '#f9f9f9',
      secondary: 'rgba(255, 255, 255, 0.64)',
    },
    action: {
      active: '#ffc800',
    },
    primary: {
      main: '#ffc800',
      contrastText: '#0a0a0a',
    },
    divider: 'rgba(255, 255, 255, 0.12)',
  },
});

export default theme;
