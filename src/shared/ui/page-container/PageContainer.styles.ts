import { css } from '@emotion/react'

export const pageContainerStyles = {
  root: css({
    width: 'min(1200px, calc(100vw - 64px))',
    margin: '0 auto',
    '@media (max-width: 1439px)': {
      width: 'min(1200px, calc(100vw - 56px))',
    },
    '@media (max-width: 1023px)': {
      width: 'min(1200px, calc(100vw - 48px))',
    },
    '@media (max-width: 767px)': {
      width: 'calc(100vw - 40px)',
    },
    '@media (max-width: 480px)': {
      width: 'calc(100vw - 24px)',
    },
  }),
}
