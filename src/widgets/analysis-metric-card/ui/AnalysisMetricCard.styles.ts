import { css } from '@emotion/react'

export const analysisMetricCardStyles = {
  card: (columnStart?: 1 | 4 | 7 | 10) =>
    css({
      gridColumn: columnStart ? `${columnStart} / span 3` : 'auto',
      gridRow: '2',
      padding: '32px',
      display: 'flex',
      flexDirection: 'column',
      gap: '12px',
      borderRadius: '32px',
      border: '1px solid #e5e7eb',
      backgroundColor: '#ffffff',
      minHeight: '241.19px',
      '@media (max-width: 1100px)': {
        gridColumn: 'span 3',
        gridRow: 'auto',
      },
      '@media (max-width: 767px)': {
        gridColumn: '1',
        minHeight: 'auto',
        padding: '24px 20px',
        borderRadius: '24px',
      },
    }),
  header: css({
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: '12px',
    '@media (max-width: 480px)': {
      flexDirection: 'column',
      alignItems: 'flex-start',
    },
  }),
  icon: css({
    width: '22.5px',
    height: '21.88px',
    backgroundColor: '#00639a',
    borderRadius: '6px',
  }),
  scoreWrap: css({
    display: 'inline-flex',
    alignItems: 'center',
    gap: '8px',
  }),
  status: css({
    color: '#00639a',
    fontSize: '14px',
    fontWeight: 500,
    lineHeight: '19.6px',
  }),
  score: css({
    padding: '8px 16px',
    borderRadius: '9999px',
    backgroundColor: '#bfdbfe',
    color: '#003f65',
    fontSize: '14px',
    lineHeight: '19.6px',
  }),
  title: css({
    margin: 0,
    color: '#000000',
    fontSize: '24px',
    fontWeight: 600,
    lineHeight: '31.2px',
    '@media (max-width: 480px)': {
      fontSize: '20px',
      lineHeight: '28px',
    },
  }),
  description: css({
    margin: 0,
    color: '#5f5f5f',
    fontSize: '16px',
    lineHeight: '24px',
    whiteSpace: 'pre-line',
    '@media (max-width: 480px)': {
      fontSize: '15px',
      lineHeight: '22px',
    },
  }),
}
