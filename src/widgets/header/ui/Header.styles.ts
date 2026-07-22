import { css } from '@emotion/react'

const pillButton = css({
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'center',
  padding: '12px 24px',
  border: 'none',
  backgroundColor: 'transparent',
  borderRadius: '9999px',
  fontSize: '14px',
  lineHeight: '19.6px',
  textDecoration: 'none',
  whiteSpace: 'nowrap',
})

export const headerStyles = {
  shell: css({
    width: '100%',
    borderBottom: '1px solid #e5e7eb',
    backgroundColor: '#ffffff',
  }),
  header: css({
    width: '100%',
    display: 'flex',
    justifyContent: 'center',
  }),
  container: css({
    width: 'min(1280px, 100%)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    minHeight: '80px',
    padding: '16px 32px',
    margin: '0 auto',
    boxSizing: 'border-box',
    '@media (max-width: 1439px)': {
      padding: '16px 28px',
    },
    '@media (max-width: 1023px)': {
      minHeight: '72px',
      padding: '14px 24px',
    },
    '@media (max-width: 767px)': {
      minHeight: '64px',
      padding: '12px 20px',
      gap: '16px',
    },
    '@media (max-width: 480px)': {
      padding: '12px',
    },
  }),
  brand: css({
    margin: 0,
    color: '#000000',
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
      fontSize: '26px',
      lineHeight: '34px',
    },
    '@media (max-width: 480px)': {
      fontSize: '22px',
      lineHeight: '30px',
    },
  }),
  actions: css({
    display: 'flex',
    alignItems: 'center',
    gap: '16px',
    justifyContent: 'flex-end',
    '@media (max-width: 1023px)': {
      gap: '12px',
    },
    '@media (max-width: 767px)': {
      gap: '10px',
    },
  }),
  loginButton: css(pillButton, {
    color: '#0a0a0a',
    border: '1px solid #0a0a0a',
    fontWeight: 400,
    cursor: 'pointer',
    '@media (max-width: 767px)': {
      padding: '10px 18px',
      fontSize: '13px',
      lineHeight: '18px',
    },
    '@media (max-width: 480px)': {
      padding: '9px 14px',
      fontSize: '12px',
      lineHeight: '16px',
    },
  }),
  signUpButton: css(pillButton, {
    color: '#ffffff',
    backgroundColor: '#0a0a0a',
    fontWeight: 500,
    cursor: 'pointer',
    '@media (max-width: 767px)': {
      padding: '10px 18px',
      fontSize: '13px',
      lineHeight: '18px',
    },
    '@media (max-width: 480px)': {
      padding: '9px 14px',
      fontSize: '12px',
      lineHeight: '16px',
    },
  }),
}
