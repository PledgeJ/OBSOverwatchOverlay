import { createTheme } from '@mui/material'
import './colours.css'

declare module '@mui/material/Button' {
  interface ButtonPropsVariantOverrides {
    scene: true;
    nav: true;
  }
  interface ButtonPropsColorOverrides {
    live: true;
    active: true;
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
            color: 'rgba(255, 255, 255, 0.25)',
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

        {
          props: { variant: 'nav' },
          style: {
            width: '100%',
            height: 44,
            justifyContent: 'flex-start',
            gap: 2,
            paddingInline: 12,
            borderRadius: 6,
            color: 'var(--colour-text-mute)',
            fontSize: 14,
            fontWeight: 500,

            '& .MuiButton-startIcon': { margin: 0, color: 'inherit' },

            '&:hover': {
              backgroundColor: '#1A1F2B',
              color: '#E6E8EE',
            },
            '&.Mui-focusVisible': {
              outline: '2px solid #4F7CFF',
              outlineOffset: -2,
            },
          },
        },
        {
          props: { variant: 'nav', color: 'active' },
          style: { 
            color: 'var(--colour-text-main)',
            backgroundColor: 'var(--colour-active-blue)', 
            borderColor: 'var(--colour-active-blue)',
            '&:hover': { backgroundColor: '#2c3a63' },
          },
        },

      ],
    },

    MuiInputLabel: {
      styleOverrides: {
        root: { color: 'white', '&.Mui-focused': { color: 'var(--colour-text-main)' } },
      },
    },
    MuiOutlinedInput: {
      styleOverrides: {
        root: {
          color: 'var(--colour-text-main)',
          '& .MuiOutlinedInput-notchedOutline': { borderColor: 'var(--colour-text-main)' },
          '&:hover .MuiOutlinedInput-notchedOutline': { borderColor: 'var(--colour-text-main)' },
          '&.Mui-focused .MuiOutlinedInput-notchedOutline': { borderColor: 'var(--colour-text-main)' },
        },
      },
    },
    MuiSelect: {
      styleOverrides: {
        icon: { color: 'var(--colour-text-main)' },
      },
    },

  },
})