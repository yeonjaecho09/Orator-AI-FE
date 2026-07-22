import { css } from '@emotion/react'

export const signupHeaderStyles = {
  root: css({
    width: '100%',
    padding: '0 32px',
    backgroundColor: '#ffffff',
    boxSizing: 'border-box',
    '@media (max-width: 1439px)': {
      padding: '0 28px',
    },
    '@media (max-width: 1023px)': {
      padding: '0 24px',
    },
    '@media (max-width: 767px)': {
      padding: '0 20px',
    },
    '@media (max-width: 375px)': {
      padding: '0 12px',
    },
  }),
  container: css({
    padding: '16px 0',
    display: 'flex',
    alignItems: 'center',
    '@media (max-width: 1023px)': {
      padding: '14px 0',
    },
    '@media (max-width: 767px)': {
      padding: '12px 0',
    },
  }),
  brand: css({
    margin: 0,
    color: '#000000',
    textDecoration: 'none',
    fontFamily: '"DM Sans", sans-serif',
    fontSize: '32px',
    fontWeight: 700,
    lineHeight: '40px',
    letterSpacing: '-0.0156em',
    '@media (max-width: 1023px)': {
      fontSize: '30px',
      lineHeight: '38px',
    },
    '@media (max-width: 767px)': {
      fontSize: '28px',
      lineHeight: '36px',
    },
    '@media (max-width: 375px)': {
      fontSize: '24px',
      lineHeight: '32px',
    },
  }),
}
