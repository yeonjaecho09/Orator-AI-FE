import { analysisScoreCardStyles } from './AnalysisScoreCard.styles'

export function AnalysisScoreCard() {
  return (
    <section css={analysisScoreCardStyles.card}>
      <h2 css={analysisScoreCardStyles.heading}>{'\uC885\uD569 \uC131\uCDE8\uB3C4'}</h2>
      <div css={analysisScoreCardStyles.gauge}>
        <div css={analysisScoreCardStyles.gaugeRing}>
          <div css={analysisScoreCardStyles.gaugeInner}>
            <p css={analysisScoreCardStyles.score}>92</p>
            <p css={analysisScoreCardStyles.label}>SCORE</p>
          </div>
        </div>
      </div>
    </section>
  )
}
