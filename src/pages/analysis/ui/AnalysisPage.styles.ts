import { css } from '@emotion/react'

export const analysisPageStyles = {
  page: css({
    minHeight: '100vh',
    backgroundColor: '#ffffff',
  }),
  main: css({
    padding: '32px',
    display: 'flex',
    flexDirection: 'column',
    gap: '64px',
    '@media (max-width: 1023px)': {
      padding: '24px',
      gap: '40px',
    },
    '@media (max-width: 767px)': {
      padding: '20px 16px 32px',
      gap: '32px',
    },
    '@media (max-width: 480px)': {
      padding: '16px 12px 24px',
    },
  }),
  headerSection: css({
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'flex-end',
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
    margin: '8px 0 0',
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
  grid: css({
    display: 'grid',
    gridTemplateColumns: 'repeat(12, minmax(0, 1fr))',
    gridTemplateRows: '385.19px 241.19px auto',
    gap: '32px',
    '@media (max-width: 1439px)': {
      gap: '24px',
    },
    '@media (max-width: 1100px)': {
      gridTemplateColumns: 'repeat(6, minmax(0, 1fr))',
      gridTemplateRows: 'auto',
    },
    '@media (max-width: 767px)': {
      gridTemplateColumns: '1fr',
      gap: '16px',
    },
  }),
}
