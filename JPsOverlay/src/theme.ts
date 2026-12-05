import { createTheme } from '@mui/material'
import './colours.css'

declare module '@mui/material/Button' {
  interface ButtonPropsVariantOverrides {
    scene: true;
  }
  interface ButtonPropsColorOverrides {
    live: true;
  }
}

export const theme = createTheme({
  typography: {
    fontFamily: "'Outfit', sans-serif",
  },
  components: {

    MuiButton: {
      defaultProps: { disableElevation: true },
      styleOverrides: {
        root: {
          height: 40,
          fontWeight: 600,
          '&.Mui-disabled': {
            color: 'rgba(255, 255, 255, 0.5)',
            cursor: 'not-allowed',
          }
        },
      },
      variants: [
        {
          props: { variant: 'scene' },
          style: {
            fontSize: 12,
            height: 48,
            flex: 1,
            backgroundColor: 'var(--colour-button)',
            border: '1px solid var(--colour-border-input)',
            '&:hover': { backgroundColor: '#2B3140' },
            transition: 'colour 0.3s ease-in-out',
          },
        },
        {
          props: { variant: 'scene', color: 'live' },
          style: { 
            backgroundColor: 'var(--colour-live-red)', 
            borderColor: 'var(--colour-live-red)',
            '&:hover': { backgroundColor: '#d44444' },
          },
        },
      ],
    },

    MuiInputLabel: {
      styleOverrides: {
        root: { color: 'white', '&.Mui-focused': { color: 'white' } },
      },
    },
    MuiOutlinedInput: {
      styleOverrides: {
        root: {
          color: 'white',
          '& .MuiOutlinedInput-notchedOutline': { borderColor: 'white' },
          '&:hover .MuiOutlinedInput-notchedOutline': { borderColor: 'white' },
          '&.Mui-focused .MuiOutlinedInput-notchedOutline': { borderColor: 'white' },
        },
      },
    },
    MuiSelect: {
      styleOverrides: {
        icon: { color: 'white' },
      },
    },
  },
})