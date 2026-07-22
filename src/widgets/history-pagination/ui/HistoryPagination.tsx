import { historyPaginationStyles } from './HistoryPagination.styles'

type HistoryPaginationProps = {
  currentPage: number
  onPageChange: (page: number) => void
  pageSize: number
  totalCount: number
}

export function HistoryPagination({
  currentPage,
  onPageChange,
  pageSize,
  totalCount,
}: HistoryPaginationProps) {
  const totalPages = Math.max(1, Math.ceil(totalCount / pageSize))
  const start = totalCount === 0 ? 0 : (currentPage - 1) * pageSize + 1
  const end = Math.min(currentPage * pageSize, totalCount)
  const copy = `총 ${totalCount}개 중 ${start}-${end}개 표시됨`

  return (
    <footer css={historyPaginationStyles.root}>
      <p css={historyPaginationStyles.copy}>{copy}</p>

      <div css={historyPaginationStyles.controls}>
        <button
          type="button"
          css={historyPaginationStyles.iconButton}
          aria-label="previous page"
          onClick={() => onPageChange(Math.max(1, currentPage - 1))}
          disabled={currentPage === 1}
        >
          <span css={historyPaginationStyles.chevron('left')} />
        </button>
        {Array.from({ length: totalPages }, (_, index) => {
          const page = index + 1
          return (
            <button
              key={page}
              type="button"
              css={historyPaginationStyles.pageButton(page === currentPage)}
              onClick={() => onPageChange(page)}
            >
              {page}
            </button>
          )
        })}
        <button
          type="button"
          css={historyPaginationStyles.iconButton}
          aria-label="next page"
          onClick={() => onPageChange(Math.min(totalPages, currentPage + 1))}
          disabled={currentPage === totalPages}
        >
          <span css={historyPaginationStyles.chevron('right')} />
        </button>
      </div>
    </footer>
  )
}
