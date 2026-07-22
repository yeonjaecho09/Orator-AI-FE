import { analysisScoreCardStyles } from './AnalysisScoreCard.styles'

type AnalysisScoreCardProps = {
  score: number
}

export function AnalysisScoreCard({ score }: AnalysisScoreCardProps) {
  return (
    <section css={analysisScoreCardStyles.card}>
      <h2 css={analysisScoreCardStyles.heading}>종합 성취도</h2>
      <div css={analysisScoreCardStyles.gauge}>
        <div css={analysisScoreCardStyles.gaugeRing(score)}>
          <div css={analysisScoreCardStyles.gaugeInner}>
            <p css={analysisScoreCardStyles.score}>{score}</p>
            <p css={analysisScoreCardStyles.label}>SCORE</p>
          </div>
        </div>
      </div>
    </section>
  )
}
