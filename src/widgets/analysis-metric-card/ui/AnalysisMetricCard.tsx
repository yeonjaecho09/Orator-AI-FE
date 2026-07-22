import { analysisMetricCardStyles } from './AnalysisMetricCard.styles'

type AnalysisMetricCardProps = {
  columnStart?: 1 | 4 | 7 | 10
  description: string
  score: string
  status?: string
  title: string
}

export function AnalysisMetricCard({
  title,
  score,
  description,
  columnStart,
  status = '우수',
}: AnalysisMetricCardProps) {
  return (
    <section css={analysisMetricCardStyles.card(columnStart)}>
      <div css={analysisMetricCardStyles.header}>
        <span css={analysisMetricCardStyles.icon} />
        <div css={analysisMetricCardStyles.scoreWrap}>
          <span css={analysisMetricCardStyles.status}>{status}</span>
          <span css={analysisMetricCardStyles.score}>{score}</span>
        </div>
      </div>
      <h3 css={analysisMetricCardStyles.title}>{title}</h3>
      <p css={analysisMetricCardStyles.description}>{description}</p>
    </section>
  )
}
