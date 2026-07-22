import { css } from '@emotion/react'

export const analysisScoreCardStyles = {
  card: css({
    gridColumn: '1 / span 5',
    gridRow: '1',
    padding: '32px',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: '32px',
    border: '1px solid #e5e7eb',
    backgroundColor: '#ffffff',
    '@media (max-width: 1100px)': {
      gridColumn: '1 / span 3',
      gridRow: 'auto',
    },
    '@media (max-width: 767px)': {
      gridColumn: '1',
      padding: '24px 20px',
      borderRadius: '24px',
    },
  }),
  heading: css({
    margin: 0,
    alignSelf: 'stretch',
    color: '#000000',
    fontSize: '24px',
    fontWeight: 600,
    lineHeight: '31.2px',
    '@media (max-width: 480px)': {
      fontSize: '20px',
      lineHeight: '28px',
    },
  }),
  gauge: css({
    width: '256px',
    height: '256px',
    display: 'grid',
    placeItems: 'center',
    marginTop: '12px',
    '@media (max-width: 480px)': {
      width: '200px',
      height: '200px',
    },
  }),
  gaugeRing: (score: number) =>
    css({
      width: '256px',
      height: '256px',
      padding: '18px',
      borderRadius: '9999px',
      background: `conic-gradient(#3daeff 0 ${score}%, #e5e7eb ${score}% 100%)`,
      '@media (max-width: 480px)': {
        width: '200px',
        height: '200px',
        padding: '14px',
      },
    }),
  gaugeInner: css({
    width: '100%',
    height: '100%',
    display: 'grid',
    placeItems: 'center',
    alignContent: 'center',
    gap: '0',
    borderRadius: '9999px',
    backgroundColor: '#ffffff',
  }),
  score: css({
    margin: 0,
    color: '#000000',
    fontSize: '56px',
    fontWeight: 600,
    lineHeight: '61.6px',
    letterSpacing: '-0.0268em',
    '@media (max-width: 480px)': {
      fontSize: '44px',
      lineHeight: '50px',
    },
  }),
  label: css({
    margin: '-1px 0 0',
    color: '#5f5f5f',
    fontSize: '14px',
    fontWeight: 500,
    lineHeight: '19.6px',
    letterSpacing: '0.1em',
  }),
}
