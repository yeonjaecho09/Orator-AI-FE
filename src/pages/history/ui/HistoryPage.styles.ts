import { css } from '@emotion/react'

export const historyPageStyles = {
  page: css({
    minHeight: '100vh',
    backgroundColor: '#ffffff',
  }),
  main: css({
    width: 'min(1376px, 100%)',
    margin: '0 auto',
    display: 'flex',
    flexDirection: 'column',
    gap: '64px',
    padding: '64px 32px',
    boxSizing: 'border-box',
    '@media (max-width: 1023px)': {
      gap: '48px',
      padding: '40px 24px',
    },
    '@media (max-width: 767px)': {
      gap: '32px',
      padding: '32px 16px',
    },
    '@media (max-width: 480px)': {
      padding: '24px 12px',
    },
  }),
  headerSection: css({
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    gap: '24px',
    '@media (max-width: 900px)': {
      flexDirection: 'column',
      alignItems: 'stretch',
    },
  }),
  copy: css({
    display: 'flex',
    flexDirection: 'column',
    gap: '4px',
    maxWidth: '720px',
  }),
  title: css({
    margin: 0,
    color: '#000000',
    fontSize: '40px',
    fontWeight: 700,
    lineHeight: '48px',
    letterSpacing: '-0.025em',
    '@media (max-width: 767px)': {
      fontSize: '32px',
      lineHeight: '40px',
    },
    '@media (max-width: 480px)': {
      fontSize: '28px',
      lineHeight: '34px',
    },
  }),
  subtitle: css({
    margin: 0,
    color: '#5f5f5f',
    fontSize: '18px',
    lineHeight: '27px',
    '@media (max-width: 767px)': {
      fontSize: '16px',
      lineHeight: '24px',
    },
  }),
  statusCard: css({
    padding: '24px',
    borderRadius: '24px',
    border: '1px solid #e5e7eb',
    backgroundColor: '#ffffff',
    color: '#1a1c1c',
    fontSize: '16px',
    lineHeight: '24px',
  }),
  tableWrap: css({
    width: '100%',
    borderRadius: '32px',
    border: '1px solid #e5e7eb',
    backgroundColor: '#ffffff',
    boxShadow: '0 1px 2px rgba(0, 0, 0, 0.05)',
    overflow: 'hidden',
    '@media (max-width: 767px)': {
      borderRadius: '24px',
    },
  }),
}
