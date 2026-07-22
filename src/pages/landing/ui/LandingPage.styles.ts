import { css } from '@emotion/react'

export const pageStyles = {
  page: css({
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: '64px',
    width: '100%',
    '@media (max-width: 1023px)': {
      gap: '56px',
    },
    '@media (max-width: 767px)': {
      gap: '48px',
    },
  }),
  main: css({
    width: '100%',
    display: 'flex',
    justifyContent: 'center',
  }),
}
