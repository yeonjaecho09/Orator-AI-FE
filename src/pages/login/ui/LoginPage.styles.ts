import { css } from '@emotion/react'

export const loginPageStyles = {
  page: css({
    height: '100vh',
    display: 'flex',
    flexDirection: 'column',
    overflow: 'hidden',
    backgroundColor: '#ffffff',
    '@media (max-height: 760px)': {
      height: 'auto',
      minHeight: '100vh',
      overflowY: 'auto',
    },
  }),
  main: css({
    flex: 1,
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    padding: '32px',
    backgroundColor: '#f9f9f9',
    boxSizing: 'border-box',
    '@media (max-width: 1439px)': {
      padding: '28px',
    },
    '@media (max-width: 1023px)': {
      padding: '24px',
    },
    '@media (max-width: 767px)': {
      padding: '20px',
    },
    '@media (max-width: 375px)': {
      padding: '12px',
    },
    '@media (max-height: 760px)': {
      alignItems: 'flex-start',
      paddingTop: '24px',
      paddingBottom: '24px',
    },
  }),
}
