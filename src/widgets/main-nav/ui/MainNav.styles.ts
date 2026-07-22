import { css } from '@emotion/react'

export const mainNavStyles = {
  root: css({
    width: '100%',
    minHeight: '80px',
    padding: '0 32px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#FFFFFF',
    boxSizing: 'border-box',
    '@media (max-width: 1023px)': {
      minHeight: '72px',
      padding: '0 24px',
    },
    '@media (max-width: 900px)': {
      flexWrap: 'wrap',
      height: 'auto',
      gap: '16px',
      padding: '20px',
    },
    '@media (max-width: 480px)': {
      padding: '16px 12px',
    },
  }),
  brand: css({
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
    '@media (max-width: 480px)': {
      fontSize: '24px',
      lineHeight: '32px',
    },
  }),
  links: css({
    display: 'flex',
    alignItems: 'center',
    flexShrink: 0,
    '@media (max-width: 900px)': {
      order: 3,
      width: '100%',
      overflowX: 'auto',
    },
  }),
  link: css({
    display: 'inline-flex',
    alignItems: 'center',
    textDecoration: 'none',
    '& + &': {
      marginLeft: '24px',
    },
  }),
  linkLabel: (active: boolean) =>
    css({
      color: active ? '#00639a' : '#5f5f5f',
      fontFamily: 'Pretendard, sans-serif',
      fontSize: '16px',
      fontWeight: 400,
      lineHeight: '24px',
      paddingBottom: active ? '2px' : 0,
      borderBottom: active ? '2px solid #00639a' : 'none',
      boxSizing: 'border-box',
      '@media (max-width: 480px)': {
        fontSize: '14px',
        lineHeight: '20px',
      },
    }),
  cta: css({
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '12px 24px',
    flexShrink: 0,
    borderRadius: '9999px',
    backgroundColor: '#0a0a0a',
    color: '#ffffff',
    textDecoration: 'none',
    fontFamily: 'Pretendard, sans-serif',
    fontSize: '14px',
    fontWeight: 600,
    lineHeight: '19.6px',
    '@media (max-width: 480px)': {
      padding: '11px 18px',
      fontSize: '13px',
      lineHeight: '18px',
    },
  }),
  actions: css({
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
    justifyContent: 'flex-end',
    '@media (max-width: 900px)': {
      width: '100%',
      justifyContent: 'flex-end',
    },
    '@media (max-width: 480px)': {
      flexWrap: 'wrap',
      gap: '10px',
    },
  }),
  secondaryAction: css({
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '12px 18px',
    borderRadius: '9999px',
    border: '1px solid #d1d5db',
    backgroundColor: '#ffffff',
    color: '#111827',
    fontSize: '14px',
    lineHeight: '19.6px',
    cursor: 'pointer',
    '@media (max-width: 480px)': {
      padding: '11px 16px',
      fontSize: '13px',
      lineHeight: '18px',
    },
  }),
}
