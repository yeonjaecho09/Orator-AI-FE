import { css } from '@emotion/react'

export const heroSectionStyles = {
  section: css({
    display: 'grid',
    gridTemplateColumns: 'minmax(0, 1fr) 592px',
    alignItems: 'center',
    gap: '96px',
    padding: '12px 0 0',
    '@media (max-width: 1439px)': {
      gridTemplateColumns: 'minmax(0, 1fr) 540px',
      gap: '72px',
    },
    '@media (max-width: 1023px)': {
      gridTemplateColumns: '1fr',
      gap: '36px',
      paddingTop: '8px',
    },
    '@media (max-width: 767px)': {
      gap: '28px',
      paddingTop: 0,
    },
  }),
  copy: css({
    display: 'flex',
    flexDirection: 'column',
    gap: '24px',
    alignItems: 'flex-start',
    '@media (max-width: 767px)': {
      gap: '18px',
    },
  }),
  title: css({
    margin: 0,
    color: '#000000',
    fontSize: 'clamp(42px, 6vw, 80px)',
    fontFamily: 'Pretendard, sans-serif',
    fontWeight: 700,
    lineHeight: '1.1',
    letterSpacing: '-0.025em',
    whiteSpace: 'pre-line',
    '@media (max-width: 1439px)': {
      fontSize: 'clamp(40px, 5.8vw, 72px)',
    },
    '@media (max-width: 1023px)': {
      maxWidth: '12ch',
    },
    '@media (max-width: 767px)': {
      fontSize: 'clamp(34px, 10vw, 52px)',
    },
    '@media (max-width: 480px)': {
      maxWidth: 'none',
    },
  }),
  description: css({
    margin: 0,
    maxWidth: '512px',
    color: '#5f5f5f',
    fontSize: '18px',
    fontWeight: 500,
    fontFamily: 'Pretendard, sans-serif',
    lineHeight: '27px',
    whiteSpace: 'pre-line',
    '@media (max-width: 1023px)': {
      maxWidth: '100%',
      fontSize: '17px',
      lineHeight: '26px',
    },
    '@media (max-width: 767px)': {
      fontSize: '15px',
      lineHeight: '23px',
    },
    '@media (max-width: 480px)': {
      whiteSpace: 'normal',
    },
  }),
  ctaButton: css({
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '15.5px 32px 15.69px',
    borderRadius: '9999px',
    backgroundColor: '#0a0a0a',
    color: '#ffffff',
    fontSize: '24px',
    fontFamily: 'Pretendard, sans-serif',
    fontWeight: 600,
    lineHeight: '31.2px',
    textDecoration: 'none',
    '@media (max-width: 1023px)': {
      fontSize: '20px',
      lineHeight: '26px',
      padding: '14px 28px',
    },
    '@media (max-width: 767px)': {
      width: '100%',
      fontSize: '18px',
      lineHeight: '24px',
      padding: '14px 24px',
    },
  }),
  visualShell: css({
    borderRadius: '32px',
    overflow: 'hidden',
    boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
    backgroundColor: '#ffffff',
    minHeight: '710px',
    '@media (max-width: 1439px)': {
      minHeight: '640px',
    },
    '@media (max-width: 1023px)': {
      borderRadius: '28px',
      minHeight: '520px',
    },
    '@media (max-width: 767px)': {
      borderRadius: '24px',
      minHeight: '360px',
    },
  }),
  visual: css({
    display: 'block',
    width: '100%',
    height: '710px',
    objectFit: 'fill',
    objectPosition: 'center',
    '@media (max-width: 1439px)': {
      height: '640px',
    },
    '@media (max-width: 1023px)': {
      height: '520px',
      minHeight: '520px',
    },
    '@media (max-width: 767px)': {
      height: '360px',
      minHeight: '360px',
    },
    '@media (max-width: 480px)': {
      height: '280px',
      minHeight: '280px',
    },
  }),
}
