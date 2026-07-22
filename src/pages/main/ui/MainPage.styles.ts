import { css } from '@emotion/react'

export const mainPageStyles = {
  page: css({
    minHeight: '100vh',
    backgroundColor: '#f9f9f9',
  }),
  canvas: css({
    padding: '32px',
    '@media (max-width: 1023px)': {
      padding: '24px',
    },
    '@media (max-width: 767px)': {
      padding: '16px',
    },
    '@media (max-width: 480px)': {
      padding: '12px',
    },
  }),
  layout: css({
    display: 'grid',
    gridTemplateColumns: '320px minmax(0, 1fr)',
    gap: '32px',
    alignItems: 'start',
    '@media (max-width: 1439px)': {
      gridTemplateColumns: '300px minmax(0, 1fr)',
      gap: '24px',
    },
    '@media (max-width: 1100px)': {
      gridTemplateColumns: '1fr',
    },
  }),
  content: css({
    display: 'flex',
    flexDirection: 'column',
    gap: '32px',
    minWidth: 0,
    '@media (max-width: 1023px)': {
      gap: '24px',
    },
    '@media (max-width: 767px)': {
      gap: '20px',
    },
  }),
}
