import { css } from '@emotion/react'

export const analysisInsightsStyles = {
  section: css({
    gridColumn: '1 / span 12',
    gridRow: '3 / span 2',
    padding: '32px',
    borderRadius: '32px',
    border: '1px solid #e5e7eb',
    backgroundColor: '#f3f3f4',
    '@media (max-width: 767px)': {
      gridColumn: '1',
      gridRow: 'auto',
      padding: '24px 20px',
      borderRadius: '24px',
    },
  }),
  inner: css({
    display: 'flex',
    flexDirection: 'column',
    gap: '24px',
  }),
  heading: css({
    display: 'flex',
    alignItems: 'center',
    gap: '16px',
  }),
  headingIcon: css({
    width: '33px',
    height: '33px',
    borderRadius: '10px',
    backgroundColor: '#00639a',
  }),
  headingText: css({
    margin: 0,
    color: '#000000',
    fontSize: '32px',
    fontWeight: 700,
    lineHeight: '40px',
    letterSpacing: '-0.0156em',
    '@media (max-width: 480px)': {
      fontSize: '24px',
      lineHeight: '32px',
    },
  }),
  grid: css({
    display: 'grid',
    gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
    gap: '56px 26px',
    '@media (max-width: 900px)': {
      gridTemplateColumns: '1fr',
      gap: '24px',
    },
  }),
  item: css({
    display: 'flex',
    gap: '15px',
    minHeight: '69px',
    '@media (max-width: 480px)': {
      gap: '12px',
    },
  }),
  itemIconWrap: css({
    height: '52px',
    padding: '12px',
    display: 'grid',
    placeItems: 'center',
    borderRadius: '12px',
    backgroundColor: '#ffffff',
    boxShadow: '0 1px 2px rgba(0, 0, 0, 0.05)',
    flexShrink: 0,
  }),
  itemIcon: css({
    width: '20px',
    height: '20px',
    borderRadius: '6px',
    backgroundColor: '#e59600',
  }),
  itemCopy: css({
    display: 'flex',
    flexDirection: 'column',
    gap: '15px',
    width: '100%',
    '@media (max-width: 480px)': {
      gap: '10px',
    },
  }),
  itemTitle: css({
    margin: 0,
    color: '#000000',
    fontSize: '20px',
    fontWeight: 700,
    lineHeight: '19.6px',
    '@media (max-width: 480px)': {
      fontSize: '18px',
      lineHeight: '24px',
    },
  }),
  itemBody: css({
    margin: 0,
    color: '#5f5f5f',
    fontSize: '16px',
    lineHeight: '19.6px',
    '@media (max-width: 480px)': {
      fontSize: '14px',
      lineHeight: '20px',
    },
  }),
}
