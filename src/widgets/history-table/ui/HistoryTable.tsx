import { Link } from 'react-router-dom'
import { buildAnalysisRoute } from '../../../shared/routing/routes'
import { historyTableStyles } from './HistoryTable.styles'

const dateLabel = '\ub0a0\uc9dc'
const titleLabel = '\uc138\uc158 \uc81c\ubaa9'
const scoreLabel = '\ud3c9\uade0 \uc810\uc218'
const openLabel = '\uc5f4\uae30'

type HistoryRow = {
  date: string
  sessionId: string
  title: string
  score: string
  tone: 'blue' | 'gray'
}

type HistoryTableProps = {
  rows: readonly HistoryRow[]
}

export function HistoryTable({ rows }: HistoryTableProps) {
  return (
    <div css={historyTableStyles.table}>
      <div css={historyTableStyles.headerRow}>
        <div css={historyTableStyles.dateCell(true)}>{dateLabel}</div>
        <div css={historyTableStyles.titleCell(true)}>{titleLabel}</div>
        <div css={historyTableStyles.scoreCell(true)}>{scoreLabel}</div>
        <div css={historyTableStyles.actionCell(true)} />
      </div>

      <div css={historyTableStyles.body}>
        {rows.map((row, index) => (
          <Link
            key={`${row.date}-${row.title}`}
            css={historyTableStyles.row(index > 0)}
            to={buildAnalysisRoute(row.sessionId)}
            aria-label={`${row.title} ${openLabel}`}
          >
            <div css={historyTableStyles.dateCell()}>{row.date}</div>
            <div css={historyTableStyles.titleCell()}>{row.title}</div>
            <div css={historyTableStyles.scoreCell()}>
              <span css={historyTableStyles.scoreBadge(row.tone)}>{row.score}</span>
            </div>
            <div css={historyTableStyles.actionCell()}>
              <span css={historyTableStyles.chevronLink}>
                <span css={historyTableStyles.chevron} />
              </span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  )
}
