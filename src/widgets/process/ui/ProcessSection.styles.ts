import { css } from '@emotion/react'

export const processSectionStyles = {
  section: css({
    width: '100%',
    backgroundColor: '#f7f8fa',
    padding: '96px 0',
    display: 'flex',
    justifyContent: 'center',
    '@media (max-width: 1023px)': {
      padding: '72px 0',
    },
    '@media (max-width: 767px)': {
      padding: '56px 0',
    },
  }),
  container: css({
    display: 'flex',
    flexDirection: 'column',
    gap: '96px',
    padding: '0 32px',
    boxSizing: 'border-box',
    '@media (max-width: 1023px)': {
      gap: '72px',
      padding: '0 24px',
    },
    '@media (max-width: 767px)': {
      padding: 0,
      gap: '48px',
    },
  }),
  heading: css({
    display: 'flex',
    flexDirection: 'column',
    gap: '16px',
    alignItems: 'center',
    textAlign: 'center',
  }),
  title: css({
    margin: 0,
    color: '#000000',
    fontSize: 'clamp(30px, 4vw, 40px)',
    fontFamily: 'Pretendard, sans-serif',
    fontWeight: 700,
    lineHeight: '48px',
    letterSpacing: '-0.025em',
    '@media (max-width: 767px)': {
      lineHeight: '1.15',
    },
  }),
  description: css({
    margin: 0,
    color: '#5f5f5f',
    fontSize: '16px',
    fontFamily: 'Pretendard, sans-serif',
    fontWeight: 400,
    lineHeight: '24px',
    '@media (max-width: 767px)': {
      fontSize: '15px',
      lineHeight: '22px',
    },
  }),
  grid: css({
    display: 'grid',
    gridTemplateColumns: 'repeat(3, minmax(0, 1fr))',
    gap: '32px',
    '@media (max-width: 1100px)': {
      gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
      gap: '24px',
    },
    '@media (max-width: 767px)': {
      gridTemplateColumns: '1fr',
    },
  }),
  card: css({
    display: 'flex',
    flexDirection: 'column',
    gap: '12px',
    padding: '32px',
    minHeight: '321px',
    borderRadius: '32px',
    border: '1px solid #e5e7eb',
    backgroundColor: '#ffffff',
    boxSizing: 'border-box',
    '@media (max-width: 1023px)': {
      minHeight: '280px',
      padding: '28px',
      borderRadius: '28px',
    },
    '@media (max-width: 767px)': {
      minHeight: 'auto',
      padding: '24px 20px',
      borderRadius: '24px',
    },
  }),
  iconBox: css({
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    width: '64px',
    height: '64px',
    borderRadius: '16px',
    backgroundColor: '#eeeeee',
  }),
  cardTitle: css({
    margin: '12px 0 0',
    color: '#000000',
    fontSize: '24px',
    fontFamily: 'Pretendard, sans-serif',
    fontWeight: 600,
    lineHeight: '31.2px',
    '@media (max-width: 767px)': {
      fontSize: '22px',
      lineHeight: '28px',
    },
  }),
  cardDescription: css({
    margin: 0,
    color: '#5f5f5f',
    fontSize: '16px',
    fontFamily: 'Pretendard, sans-serif',
    fontWeight: 400,
    lineHeight: '24px',
    whiteSpace: 'pre-line',
    '@media (max-width: 767px)': {
      fontSize: '15px',
      lineHeight: '22px',
    },
  }),
}
