import { css } from '@emotion/react'

export const mainProgressPanelStyles = {
  panel: css({
    borderRadius: '32px',
    border: '1px solid #e5e7eb',
    backgroundColor: '#ffffff',
    overflow: 'hidden',
  }),
  header: css({
    padding: '28px 32px 20px',
    borderBottom: '1px solid #e5e7eb',
  }),
  title: css({
    margin: 0,
    color: '#000000',
    fontSize: '24px',
    fontWeight: 700,
    lineHeight: '31px',
  }),
  subtitle: css({
    margin: '8px 0 0',
    color: '#5f5f5f',
    fontSize: '14px',
    lineHeight: '20px',
  }),
  table: css({
    display: 'flex',
    flexDirection: 'column',
  }),
  row: (header?: boolean) =>
    css({
      display: 'grid',
      gridTemplateColumns: '120px 1.2fr 100px 1.6fr',
      gap: '16px',
      padding: '18px 32px',
      borderTop: header ? 'none' : '1px solid #e5e7eb',
      color: header ? '#5f5f5f' : '#000000',
      fontSize: '14px',
      fontWeight: header ? 600 : 400,
      lineHeight: '20px',
      '@media (max-width: 900px)': {
        gridTemplateColumns: '1fr 1fr',
      },
      '@media (max-width: 560px)': {
        gridTemplateColumns: '1fr',
      },
    }),
}
