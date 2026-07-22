import { css } from '@emotion/react'

export const historyPaginationStyles = {
  root: css({
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '24px 32px',
    borderTop: '1px solid #e5e7eb',
    backgroundColor: '#f7f8fa',
    '@media (max-width: 767px)': {
      flexDirection: 'column',
      alignItems: 'stretch',
      gap: '16px',
      padding: '20px',
    },
    '@media (max-width: 480px)': {
      padding: '16px 12px',
    },
  }),
  copy: css({
    margin: 0,
    color: '#5f5f5f',
    fontSize: '12px',
    lineHeight: '18px',
  }),
  controls: css({
    display: 'flex',
    alignItems: 'center',
  }),
  iconButton: css({
    width: '40px',
    height: '40px',
    display: 'grid',
    placeItems: 'center',
    borderRadius: '16px',
    border: '1px solid #e5e7eb',
    backgroundColor: '#ffffff',
    cursor: 'pointer',
  }),
  pageButton: (active: boolean) =>
    css({
      width: '40px',
      height: '40px',
      marginLeft: '8px',
      display: 'grid',
      placeItems: 'center',
      borderRadius: '16px',
      border: active ? 'none' : '1px solid #e5e7eb',
      backgroundColor: active ? '#0a0a0a' : '#ffffff',
      color: active ? '#ffffff' : '#0a0a0a',
      boxShadow: active ? '0 1px 2px rgba(0, 0, 0, 0.05)' : 'none',
      cursor: 'pointer',
      fontSize: '16px',
      lineHeight: '24px',
    }),
  chevron: (direction: 'left' | 'right') =>
    css({
      width: '4.93px',
      height: '8px',
      display: 'block',
      backgroundColor: '#5f5f5f',
      clipPath:
        direction === 'left'
          ? 'polygon(100% 0, 0 50%, 100% 100%, 100% 75%, 45% 50%, 100% 25%)'
          : 'polygon(0 0, 100% 50%, 0 100%, 0 75%, 55% 50%, 0 25%)',
    }),
}
