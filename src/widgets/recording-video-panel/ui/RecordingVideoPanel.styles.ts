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
  statusBadge: (state: 'connecting' | 'connected' | 'error') =>
    css({
      position: 'absolute',
      top: '20px',
      left: '20px',
      padding: '10px 14px',
      borderRadius: '9999px',
      color: '#ffffff',
      fontSize: '13px',
      fontWeight: 600,
      lineHeight: '18px',
      backdropFilter: 'blur(10px)',
      backgroundColor:
        state === 'connected'
          ? 'rgba(0, 99, 154, 0.88)'
          : state === 'error'
            ? 'rgba(186, 26, 26, 0.92)'
            : 'rgba(26, 28, 28, 0.7)',
      '@media (max-width: 767px)': {
        top: '16px',
        left: '16px',
        fontSize: '12px',
      },
    }),
  helperCopy: css({
    position: 'absolute',
    left: '24px',
    bottom: '24px',
    maxWidth: '420px',
    padding: '16px 18px',
    borderRadius: '20px',
    backgroundColor: 'rgba(8, 12, 12, 0.52)',
    backdropFilter: 'blur(14px)',
    '@media (max-width: 767px)': {
      left: '16px',
      right: '16px',
      bottom: '16px',
      maxWidth: 'none',
    },
  }),
  helperTitle: css({
    margin: 0,
    color: '#ffffff',
    fontSize: '15px',
    fontWeight: 600,
    lineHeight: '22px',
  }),
  helperBody: css({
    margin: '6px 0 0',
    color: 'rgba(255, 255, 255, 0.82)',
    fontSize: '14px',
    lineHeight: '21px',
  }),
  transcriptPill: css({
    position: 'absolute',
    right: '20px',
    top: '20px',
    width: 'min(360px, calc(100% - 40px))',
    padding: '14px 16px',
    borderRadius: '20px',
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
    boxShadow: '0 12px 30px rgba(0, 0, 0, 0.18)',
    '@media (max-width: 767px)': {
      top: '68px',
      right: '16px',
      width: 'calc(100% - 32px)',
    },
  }),
  transcriptLabel: css({
    display: 'block',
    color: '#00639a',
    fontSize: '11px',
    fontWeight: 700,
    lineHeight: '16px',
    letterSpacing: '0.04em',
    textTransform: 'uppercase',
  }),
  transcriptText: css({
    margin: '6px 0 0',
    color: '#1a1c1c',
    fontSize: '14px',
    lineHeight: '20px',
  }),
  previewOverlay: css({
    position: 'absolute',
    inset: 0,
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'center',
    padding: '32px',
    textAlign: 'center',
    background:
      'linear-gradient(180deg, rgba(10, 14, 14, 0.22) 0%, rgba(10, 14, 14, 0.54) 100%)',
    pointerEvents: 'none',
  }),
  previewTitle: css({
    margin: 0,
    color: '#ffffff',
    fontSize: '26px',
    fontWeight: 700,
    lineHeight: '34px',
    '@media (max-width: 480px)': {
      fontSize: '20px',
      lineHeight: '28px',
    },
  }),
  previewBody: css({
    margin: '12px 0 0',
    maxWidth: '420px',
    color: 'rgba(255, 255, 255, 0.8)',
    fontSize: '15px',
    lineHeight: '22px',
    '@media (max-width: 480px)': {
      fontSize: '14px',
      lineHeight: '20px',
    },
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
