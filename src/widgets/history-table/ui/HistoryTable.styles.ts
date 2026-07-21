import { css } from '@emotion/react'

export const historyTableStyles = {
  table: css({
    display: 'flex',
    flexDirection: 'column',
    overflowX: 'auto',
  }),
  headerRow: css({
    minWidth: '939px',
    display: 'grid',
    gridTemplateColumns: '306.75px 418px 190.22px minmax(24px, 1fr)',
    backgroundColor: '#f7f8fa',
    borderBottom: '1px solid #e5e7eb',
  }),
  body: css({
    display: 'flex',
    flexDirection: 'column',
  }),
  row: (withBorder?: boolean) =>
    css({
      minWidth: '939px',
      display: 'grid',
      gridTemplateColumns: '306.75px 418px 190.22px minmax(24px, 1fr)',
      borderTop: withBorder ? '1px solid #e5e7eb' : 'none',
      textDecoration: 'none',
      transition: 'background-color 160ms ease, box-shadow 160ms ease',
      cursor: 'pointer',
      '&:hover': {
        backgroundColor: '#f9fbff',
      },
    }),
  dateCell: (header?: boolean) =>
    css({
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: header ? '24px 32px' : '34.5px 32px 35.5px',
      color: header ? '#5f5f5f' : '#0a0a0a',
      fontSize: header ? '14px' : '16px',
      lineHeight: header ? '19.6px' : '24px',
      textTransform: header ? 'uppercase' : 'none',
      '@media (max-width: 767px)': {
        padding: header ? '20px 20px' : '24px 20px',
      },
    }),
  titleCell: (header?: boolean) =>
    css({
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: header ? '24px 32px' : '24.5px 32px',
      color: header ? '#5f5f5f' : '#000000',
      fontSize: header ? '14px' : '18px',
      fontWeight: header ? 400 : 400,
      lineHeight: header ? '19.6px' : '27px',
      textTransform: header ? 'uppercase' : 'none',
      '@media (max-width: 767px)': {
        padding: header ? '20px' : '20px',
        fontSize: header ? '14px' : '16px',
        lineHeight: '24px',
      },
    }),
  scoreCell: (header?: boolean) =>
    css({
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: header ? '24px 32px' : '32px 32px 30px',
      color: '#5f5f5f',
      fontSize: header ? '14px' : '16px',
      lineHeight: header ? '19.6px' : '24px',
      textTransform: header ? 'uppercase' : 'none',
      '@media (max-width: 767px)': {
        padding: header ? '20px' : '20px',
      },
    }),
  actionCell: (header?: boolean) =>
    css({
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'flex-end',
      padding: header ? '0 32px 0 0' : '38px 32px 43px 0',
      '@media (max-width: 767px)': {
        padding: header ? '0 20px 0 0' : '20px 20px 20px 0',
      },
    }),
  scoreBadge: (tone: 'blue' | 'gray') =>
    css({
      display: 'inline-flex',
      alignItems: 'center',
      padding: '7px 16px',
      borderRadius: '9999px',
      backgroundColor: tone === 'blue' ? '#cee5ff' : '#e5e2e1',
      color: tone === 'blue' ? '#004a75' : '#474646',
      fontSize: '12px',
      lineHeight: '18px',
    }),
  chevronLink: css({
    width: '8px',
    height: '24px',
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    textDecoration: 'none',
  }),
  chevron: css({
    width: '7.4px',
    height: '12px',
    display: 'block',
    backgroundColor: '#5f5f5f',
    clipPath: 'polygon(0 0, 100% 50%, 0 100%, 0 75%, 55% 50%, 0 25%)',
  }),
}
