import { css } from '@emotion/react'

export const recordingFeedbackCardStyles = {
  card: css({
    minHeight: 0,
    flex: 1.34,
    padding: '24px',
    borderRadius: '32px',
    border: '1px solid #e5e7eb',
    backgroundColor: '#ffffff',
    boxShadow: '0 1px 2px rgba(0, 0, 0, 0.05)',
    display: 'flex',
    flexDirection: 'column',
    overflow: 'hidden',
    '@media (max-width: 767px)': {
      minHeight: 'auto',
      flex: 'none',
      padding: '20px',
      borderRadius: '24px',
    },
  }),
  headingWrap: css({
    paddingBottom: '16px',
  }),
  heading: css({
    display: 'flex',
    alignItems: 'center',
    gap: '14px',
  }),
  headingIcon: css({
    width: '14.67px',
    height: '12.67px',
    backgroundColor: '#e59600',
    clipPath: 'polygon(50% 0, 100% 100%, 0 100%)',
  }),
  headingText: css({
    margin: 0,
    color: '#5f5f5f',
    fontSize: '14px',
    fontWeight: 400,
    lineHeight: '19.6px',
  }),
  list: css({
    flex: 1,
    minHeight: 0,
    display: 'flex',
    flexDirection: 'column',
    gap: '12px',
    overflowY: 'auto',
    '@media (max-width: 767px)': {
      maxHeight: '320px',
    },
  }),
  feedbackItem: css({
    padding: '14px',
    borderRadius: '16px',
    borderLeft: '4px solid #00639a',
    backgroundColor: '#f7f8fa',
  }),
  feedbackMessage: css({
    margin: 0,
    color: '#1a1c1c',
    fontSize: '16px',
    lineHeight: '24px',
    whiteSpace: 'pre-line',
  }),
  feedbackTime: css({
    margin: '12px 0 0',
    color: '#5f5f5f',
    fontSize: '12px',
    lineHeight: '18px',
  }),
}
