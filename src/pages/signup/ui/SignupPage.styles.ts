import { css } from '@emotion/react'

export const signupPageStyles = {
  page: css({
    height: '100vh',
    display: 'flex',
    flexDirection: 'column',
    overflow: 'hidden',
    backgroundColor: '#f9f9f9',
    '@media (max-height: 860px)': {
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
    padding: '24px 32px 32px',
    boxSizing: 'border-box',
    '@media (max-width: 1439px)': {
      padding: '24px 28px 28px',
    },
    '@media (max-width: 1023px)': {
      padding: '20px 24px 24px',
    },
    '@media (max-width: 767px)': {
      padding: '16px 20px 20px',
    },
    '@media (max-width: 375px)': {
      padding: '12px',
    },
    '@media (max-height: 860px)': {
      alignItems: 'flex-start',
      paddingTop: '20px',
      paddingBottom: '20px',
    },
  }),
}
