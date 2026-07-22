import { css } from '@emotion/react'

export const recordingMetricsCardStyles = {
  card: css({
    flexShrink: 0,
    padding: '24px',
    borderRadius: '32px',
    border: '1px solid #e5e7eb',
    backgroundColor: '#ffffff',
    boxShadow: '0 1px 2px rgba(0, 0, 0, 0.05)',
    '@media (max-width: 767px)': {
      padding: '20px',
      borderRadius: '24px',
    },
  }),
  heading: css({
    display: 'flex',
    alignItems: 'center',
    gap: '16px',
  }),
  headingIcon: css({
    width: '12px',
    height: '12px',
    borderRadius: '3px',
    backgroundColor: '#00639a',
  }),
  headingText: css({
    margin: 0,
    color: '#5f5f5f',
    fontSize: '14px',
    fontWeight: 400,
    lineHeight: '19.6px',
  }),
  list: css({
    display: 'flex',
    flexDirection: 'column',
    gap: '12px',
    marginTop: '16px',
  }),
  metric: (withTopBorder?: boolean, compactOnly?: boolean) =>
    css({
      display: 'flex',
      flexDirection: 'column',
      gap: compactOnly ? '0' : '8px',
      padding: withTopBorder || compactOnly ? '12px 0' : 0,
      borderTop: withTopBorder || compactOnly ? '1px solid #e5e7eb' : 'none',
    }),
  metricRow: css({
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: '12px',
  }),
  metricLabel: css({
    color: '#1a1c1c',
    fontSize: '16px',
    lineHeight: '24px',
  }),
  metricStatus: (tone: 'blue' | 'plain' | 'bluePill' | 'grayPill') =>
    css({
      color:
        tone === 'grayPill' ? '#5f5e5e' : tone === 'plain' ? '#5f5f5f' : tone === 'bluePill' ? '#003f65' : '#00639a',
      fontSize: '14px',
      lineHeight: '19.6px',
      padding:
        tone === 'bluePill' ? '4px 12px' : tone === 'grayPill' ? '3px 12px 4.59px' : 0,
      borderRadius: tone === 'bluePill' || tone === 'grayPill' ? '9999px' : 0,
      backgroundColor:
        tone === 'bluePill' ? '#bfdbfe' : tone === 'grayPill' ? '#e8e8e8' : 'transparent',
    }),
  progressTrack: css({
    display: 'block',
    width: '100%',
    height: '8px',
    borderRadius: '9999px',
    backgroundColor: '#eeeeee',
  }),
  progressFill: (progress: number) =>
    css({
      display: 'block',
      width: `${progress}%`,
      height: '100%',
      borderRadius: '9999px',
      background: 'linear-gradient(90deg, #7cc8ff 0%, #00639a 100%)',
      transition: 'width 180ms ease',
    }),
}
