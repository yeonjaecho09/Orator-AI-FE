import { css } from '@emotion/react'

export const mainSidePanelStyles = {
  panel: css({
    width: '100%',
    maxWidth: '320px',
    minHeight: '834px',
    padding: '24px',
    display: 'flex',
    flexDirection: 'column',
    gap: '10px',
    borderRadius: '32px',
    border: '1px solid #e5e7eb',
    backgroundColor: '#f7f8fa',
    boxShadow: '0 1px 2px rgba(0, 0, 0, 0.05)',
    boxSizing: 'border-box',
    '@media (max-width: 1439px)': {
      maxWidth: '300px',
    },
    '@media (max-width: 1100px)': {
      maxWidth: '100%',
      minHeight: 'auto',
    },
    '@media (max-width: 767px)': {
      padding: '20px',
      borderRadius: '24px',
    },
  }),
  heading: css({
    width: '100%',
  }),
  headingText: css({
    margin: 0,
    color: '#5f5f5f',
    fontSize: '20px',
    fontWeight: 700,
    lineHeight: '24px',
    letterSpacing: '0.04em',
    textTransform: 'uppercase',
  }),
  feedbackList: css({
    width: '100%',
    height: '751px',
    display: 'flex',
    flexDirection: 'column',
    gap: '10px',
    overflowY: 'auto',
    paddingRight: '4px',
    '@media (max-width: 1100px)': {
      width: '100%',
      height: 'auto',
    },
  }),
  feedbackItem: (muted?: boolean) =>
    css({
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      gap: '12px',
      padding: '16px',
      borderRadius: '12px',
      border: '1px solid #e5e7eb',
      backgroundColor: '#ffffff',
      opacity: muted ? 0.8 : 1,
      '@media (max-width: 480px)': {
        flexDirection: 'column',
        alignItems: 'flex-start',
      },
    }),
  feedbackCopy: css({
    display: 'flex',
    flexDirection: 'column',
  }),
  feedbackTitle: css({
    margin: 0,
    color: '#1a1c1c',
    fontSize: '16px',
    fontWeight: 600,
    lineHeight: '24px',
  }),
  feedbackDate: css({
    margin: 0,
    color: '#5f5f5f',
    fontSize: '10px',
    fontWeight: 600,
    lineHeight: '15px',
  }),
  scoreBadge: (muted?: boolean) =>
    css({
      padding: '8px 12px',
      borderRadius: '9999px',
      backgroundColor: muted ? '#e5e2e1' : 'rgba(61, 174, 255, 0.1)',
      color: muted ? '#5f5e5e' : '#00639a',
      fontSize: '16px',
      fontWeight: 600,
      lineHeight: '24px',
    }),
}
