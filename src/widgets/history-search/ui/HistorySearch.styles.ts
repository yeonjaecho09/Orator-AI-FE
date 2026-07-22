import { css } from '@emotion/react'

export const historySearchStyles = {
  root: css({
    width: '384px',
    minWidth: '384px',
    display: 'flex',
    alignItems: 'center',
    padding: '12px 24px',
    borderRadius: '9999px',
    border: '1px solid #e5e7eb',
    backgroundColor: '#f3f3f4',
    '@media (max-width: 900px)': {
      width: '100%',
      minWidth: 0,
    },
  }),
  icon: css({
    width: '18px',
    height: '18px',
    flexShrink: 0,
    border: '2px solid #5f5f5f',
    borderRadius: '9999px',
    position: 'relative',
    '&::after': {
      content: '""',
      position: 'absolute',
      right: '-5px',
      bottom: '-4px',
      width: '7px',
      height: '2px',
      backgroundColor: '#5f5f5f',
      transform: 'rotate(45deg)',
      transformOrigin: 'center',
      borderRadius: '9999px',
    },
  }),
  input: css({
    width: '100%',
    border: 'none',
    backgroundColor: 'transparent',
    padding: '9px 12px 10px',
    color: '#1a1c1c',
    fontSize: '16px',
    outline: 'none',
    '&::placeholder': {
      color: '#5f5f5f',
    },
  }),
}
