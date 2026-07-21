import { css } from '@emotion/react'

export const recordingVideoPanelStyles = {
  panel: css({
    position: 'relative',
    height: '100%',
    minHeight: 0,
    overflow: 'hidden',
    borderRadius: '32px',
    backgroundColor: '#1a1c1c',
    boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
    '@media (max-width: 1100px)': {
      minHeight: '520px',
    },
    '@media (max-width: 767px)': {
      minHeight: '360px',
      borderRadius: '24px',
    },
    '@media (max-width: 480px)': {
      minHeight: '280px',
    },
  }),
  video: css({
    display: 'block',
    width: '100%',
    height: '100%',
    objectFit: 'cover',
    transform: 'scaleX(-1)',
  }),
  fallback: css({
    position: 'absolute',
    inset: 0,
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'center',
    padding: '32px',
    textAlign: 'center',
    background:
      'linear-gradient(180deg, rgba(26, 28, 28, 0.45) 0%, rgba(26, 28, 28, 0.85) 100%)',
  }),
  fallbackTitle: css({
    margin: 0,
    color: '#ffffff',
    fontSize: '28px',
    fontWeight: 700,
    lineHeight: '36px',
    '@media (max-width: 480px)': {
      fontSize: '22px',
      lineHeight: '30px',
    },
  }),
  fallbackBody: css({
    margin: '12px 0 0',
    maxWidth: '420px',
    color: 'rgba(255, 255, 255, 0.82)',
    fontSize: '16px',
    lineHeight: '24px',
    '@media (max-width: 480px)': {
      fontSize: '14px',
      lineHeight: '21px',
    },
  }),
}
