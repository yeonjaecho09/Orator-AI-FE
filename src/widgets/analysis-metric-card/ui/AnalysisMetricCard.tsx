import { analysisMetricCardStyles } from './AnalysisMetricCard.styles'

type AnalysisMetricCardProps = {
  title: string
  score: string
  description: string
  columnStart?: 1 | 4 | 7 | 10
}

export function AnalysisMetricCard({
  title,
  score,
  description,
  columnStart,
}: AnalysisMetricCardProps) {
  return (
    <section css={analysisMetricCardStyles.card(columnStart)}>
      <div css={analysisMetricCardStyles.header}>
        <span css={analysisMetricCardStyles.icon} />
        <div css={analysisMetricCardStyles.scoreWrap}>
          <span css={analysisMetricCardStyles.status}>{'\uC6B0\uC218'}</span>
          <span css={analysisMetricCardStyles.score}>{score}</span>
        </div>
      </div>
      <h3 css={analysisMetricCardStyles.title}>{title}</h3>
      <p css={analysisMetricCardStyles.description}>{description}</p>
    </section>
  )
}
