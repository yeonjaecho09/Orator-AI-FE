import { css } from '@emotion/react'

export const recordingHeaderStyles = {
  root: css({
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '16px 32px 14px',
    '@media (max-width: 1023px)': {
      padding: '14px 24px 12px',
    },
    '@media (max-width: 767px)': {
      padding: '12px 16px 10px',
      gap: '12px',
      flexWrap: 'wrap',
    },
    '@media (max-width: 480px)': {
      padding: '10px 12px 8px',
    },
  }),
  status: css({
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
  }),
  dot: (isRecording: boolean, state: 'connecting' | 'connected' | 'error') =>
    css({
      width: '10px',
      height: '10px',
      borderRadius: '9999px',
      backgroundColor: !isRecording
        ? '#5f5e5e'
        : state === 'connected'
          ? '#00639a'
          : state === 'error'
            ? '#ba1a1a'
            : '#5f5e5e',
      boxShadow: isRecording ? '0 0 0 6px rgba(0, 99, 154, 0.08)' : 'none',
    }),
  titleWrap: css({
    display: 'flex',
    flexDirection: 'column',
    gap: '2px',
  }),
  title: css({
    margin: 0,
    color: '#000000',
    fontSize: '20px',
    fontWeight: 600,
    lineHeight: '28px',
    '@media (max-width: 767px)': {
      fontSize: '18px',
      lineHeight: '24px',
    },
    '@media (max-width: 480px)': {
      fontSize: '16px',
      lineHeight: '22px',
    },
  }),
  caption: css({
    margin: 0,
    color: '#5f5f5f',
    fontSize: '13px',
    lineHeight: '18px',
  }),
  timer: css({
    display: 'inline-flex',
    alignItems: 'center',
    gap: '10px',
    padding: '6px 12px',
    borderRadius: '9999px',
    backgroundColor: '#e8e8e8',
    '@media (max-width: 480px)': {
      gap: '8px',
      padding: '5px 10px',
    },
  }),
  timerIcon: css({
    width: '18px',
    height: '18px',
    borderRadius: '9999px',
    border: '2px solid #5f5f5f',
    position: 'relative',
    '&::before': {
      content: '""',
      position: 'absolute',
      left: '7px',
      top: '3px',
      width: '2px',
      height: '5px',
      backgroundColor: '#5f5f5f',
      borderRadius: '9999px',
    },
    '&::after': {
      content: '""',
      position: 'absolute',
      left: '7px',
      top: '7px',
      width: '4px',
      height: '2px',
      backgroundColor: '#5f5f5f',
      borderRadius: '9999px',
    },
  }),
  timerText: css({
    color: '#000000',
    fontFamily: '"DM Sans", sans-serif',
    fontSize: '13px',
    fontWeight: 600,
    lineHeight: '18px',
    '@media (max-width: 480px)': {
      fontSize: '12px',
      lineHeight: '16px',
    },
  }),
}
