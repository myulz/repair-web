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
    fontFamily: 'var(--font-roboto)',
  },
  palette: {
    gold: {
      main: '#ffc500',
      light: '#ffc500',
      dark: '#ffc500',
      contrastText: '#242105',
    },
    background: {
      paper: '#fff',
    },
    text: {
      primary: '#173A5E',
      secondary: 'rgba(255, 255, 255, 0.8)',
    },
    action: {
      active: '#001E3C',
    },
    primary: {
      main: '#fff',
    },
  }
});

export default theme;
