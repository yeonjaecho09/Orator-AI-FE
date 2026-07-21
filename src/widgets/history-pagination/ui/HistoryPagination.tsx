import { historyPaginationStyles } from './HistoryPagination.styles'

const copy = '\ucd1d 28\uac1c \uc911 10\uac1c \ud45c\uc2dc\ub428'

export function HistoryPagination() {
  return (
    <footer css={historyPaginationStyles.root}>
      <p css={historyPaginationStyles.copy}>{copy}</p>

      <div css={historyPaginationStyles.controls}>
        <button type="button" css={historyPaginationStyles.iconButton} aria-label="previous page">
          <span css={historyPaginationStyles.chevron('left')} />
        </button>
        <button type="button" css={historyPaginationStyles.pageButton(true)}>
          1
        </button>
        <button type="button" css={historyPaginationStyles.pageButton(false)}>
          2
        </button>
        <button type="button" css={historyPaginationStyles.pageButton(false)}>
          3
        </button>
        <button type="button" css={historyPaginationStyles.iconButton} aria-label="next page">
          <span css={historyPaginationStyles.chevron('right')} />
        </button>
      </div>
    </footer>
  )
}
