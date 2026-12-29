'use client'

import { createTheme } from '@mui/material/styles';

const theme = createTheme({
  palette: {
    mode: 'light',
    primary: {
      light: '#fad2d0',
      main: '#d88473',
      dark: '#e26433',
      contrastText: '#fff',
    },
    secondary: {
      light: '#8aceb9',
      main: '#43AA8B',
      dark: '#2e8d6e',
      contrastText: '#fff',
    },
    background: {
      default: '#1D70A2',
      paper: '#2792c9'
    },
    text: {
      primary: '#FBFFF1',
      secondary: '#F2F7F2'
    },
    info: {
      light: '#FBFFF1',
      main: '#FBFFF1',
      dark: '#FBFFF1',
      contrastText: '#fff',
    }
  },
  typography: {
    h1: {
      fontFamily: 'var(--font-climate-crisis)',
      fontVariationSettings: '"YEAR" 1979',
      textShadow: '0px 5px 10px rgba(0, 0, 0, 0.1)'
    },
    h2: {
      fontFamily: 'var(--font-climate-crisis)',
      fontVariationSettings: '"YEAR" 1979',
      textShadow: '0px 5px 10px rgba(0, 0, 0, 0.1)'
    },
    h3: {
      fontFamily: 'var(--font-climate-crisis)',
      fontVariationSettings: '"YEAR" 1979',
      textShadow: '0px 5px 10px rgba(0, 0, 0, 0.1)'
    },
    h4: {
      fontFamily: 'var(--font-climate-crisis)',
      fontVariationSettings: '"YEAR" 1979',
      textShadow: '0px 5px 10px rgba(0, 0, 0, 0.1)'
    },
    h5: {
      fontFamily: 'var(--font-climate-crisis)',
      fontVariationSettings: '"YEAR" 1979',
      textShadow: '0px 5px 10px rgba(0, 0, 0, 0.1)'
    },
    h6: {
      fontFamily: 'var(--font-climate-crisis)',
      fontVariationSettings: '"YEAR" 1979',
      textShadow: '0px 5px 10px rgba(0, 0, 0, 0.1)',
    },
    subtitle1: {
      fontFamily: 'var(--font-climate-crisis)',
      fontVariationSettings: '"YEAR" 2000',
      textShadow: '0px 5px 10px rgba(0, 0, 0, 0.1)'
    },
    subtitle2: {
      fontFamily: 'var(--font-climate-crisis)',
      fontVariationSettings: '"YEAR" 2000',
      textShadow: '0px 5px 10px rgba(0, 0, 0, 0.1)'
    },
    body1: {
      fontFamily: 'var(--font-signika)',
      textShadow: '0px 5px 10px rgba(0, 0, 0, 0.1)',
      fontSize: '18px'
    },
    body2: {
      fontFamily: 'var(--font-signika)',
      textShadow: '0px 5px 10px rgba(0, 0, 0, 0.1)',
      fontSize: '18px'
    }
  },
  components: {
    MuiTypography: {
      styleOverrides: {
        h1: ({ theme }) => ({
          color: theme.palette.text.primary,
        }),
        h2: ({ theme }) => ({
          color: theme.palette.text.primary,
        }),
        h3: ({ theme }) => ({
          color: theme.palette.text.primary,
        }),
        h4: ({ theme }) => ({
          color: theme.palette.text.primary,
        }),
        h5: ({ theme }) => ({
          color: theme.palette.text.primary,
        }),
        h6: ({ theme }) => ({
          color: theme.palette.text.primary,
        }),
        subtitle1: ({ theme }) => ({
          color: theme.palette.text.secondary,
        }),
        subtitle2: ({ theme }) => ({
          color: theme.palette.text.secondary,
        }),
        body1: ({ theme }) => ({
          color: theme.palette.text.secondary,
        }),
        body2: ({ theme }) => ({
          color: theme.palette.text.secondary,
        }),
      },
    },
  }
});

export default theme;
