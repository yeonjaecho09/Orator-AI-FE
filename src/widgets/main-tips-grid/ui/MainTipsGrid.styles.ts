import { css } from '@emotion/react'

export const mainTipsGridStyles = {
  section: css({
    display: 'flex',
    flexDirection: 'column',
    gap: '24px',
  }),
  header: css({
    display: 'flex',
    alignItems: 'flex-end',
  }),
  title: css({
    margin: 0,
    color: '#000000',
    fontSize: '16px',
    fontWeight: 500,
    lineHeight: '24px',
  }),
  grid: css({
    display: 'grid',
    gridTemplateColumns: 'repeat(3, minmax(0, 1fr))',
    gap: '24px',
    '@media (max-width: 1100px)': {
      gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
    },
    '@media (max-width: 767px)': {
      gridTemplateColumns: '1fr',
      gap: '16px',
    },
  }),
  card: css({
    minHeight: '234px',
    padding: '32px',
    borderRadius: '32px',
    border: '1px solid #e5e7eb',
    backgroundColor: '#ffffff',
    boxSizing: 'border-box',
    '@media (max-width: 1023px)': {
      padding: '24px',
      borderRadius: '24px',
      minHeight: '220px',
    },
    '@media (max-width: 767px)': {
      minHeight: 'auto',
      padding: '20px',
    },
  }),
  iconBox: (tone: 'blue' | 'orange' | 'lightBlue') =>
    css({
      display: 'grid',
      placeItems: 'center',
      width: '48px',
      height: '48px',
      borderRadius: '16px',
      marginBottom: '12px',
      backgroundColor:
        tone === 'orange' ? '#ffddb5' : tone === 'lightBlue' ? '#cee5ff' : '#bfdbfe',
    }),
  iconGlyph: (tone: 'blue' | 'orange' | 'lightBlue') =>
    css({
      width: tone === 'lightBlue' ? '18px' : tone === 'orange' ? '20px' : '22px',
      height: tone === 'lightBlue' ? '18px' : tone === 'orange' ? '16px' : '15px',
      borderRadius: '4px',
      backgroundColor: tone === 'orange' ? '#835400' : '#00639a',
      opacity: 0.9,
    }),
  cardTitle: css({
    margin: 0,
    color: '#000000',
    fontSize: '16px',
    fontWeight: 600,
    lineHeight: '24px',
  }),
  cardBody: css({
    margin: '12px 0 0',
    color: '#5f5f5f',
    fontSize: '16px',
    lineHeight: '24px',
    whiteSpace: 'pre-line',
    '@media (max-width: 480px)': {
      fontSize: '15px',
      lineHeight: '22px',
      whiteSpace: 'normal',
    },
  }),
}
