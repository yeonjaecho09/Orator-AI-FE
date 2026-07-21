import { AnalysisInsights } from '../../../widgets/analysis-insights'
import { AnalysisMetricCard } from '../../../widgets/analysis-metric-card'
import { AnalysisPreview } from '../../../widgets/analysis-preview'
import { AnalysisScoreCard } from '../../../widgets/analysis-score-card'
import { analysisPageStyles } from './AnalysisPage.styles'

const metricCards = [
  {
    title: '\uBAA9\uC18C\uB9AC \uD06C\uAE30',
    score: '90/100',
    description:
      '\uBC1C\uD45C \uB0B4\uB0B4 \uC77C\uC815\uD55C \uC131\uB7C9\uC744 \uC720\uC9C0\n\uD558\uC5EC \uC804\uB2EC\uB825\uC774 \uB9E4\uC6B0 \uB6F0\uC5B4\uB0A9\uB2C8\n\uB2E4.',
  },
  {
    title: '\uB9D0\uD558\uAE30 \uC18D\uB3C4',
    score: '90/100',
    description:
      '\uD3C9\uADE0 155wpm\uC785\uB2C8\uB2E4. \uACB0\uB860 \uBD80\uBD84\uC5D0\n\uC11C\uB294 \uC870\uAE08 \uB354 \uCC9C\uCC9C\uD788 \uB9D0\uC500 \uD574\n\uBCF4\uC138\uC694.',
  },
  {
    title: '\uC2DC\uC120 \uCC98\uB9AC',
    score: '90/100',
    description:
      '\uD3C9\uADE0 155wpm\uC785\uB2C8\uB2E4. \uACB0\uB860 \uBD80\uBD84\uC5D0\uC11C\n\uB294 \uC870\uAE08 \uB354 \uCC9C\uCC9C\uD788 \uB9D0\uC500 \uD574\uBCF4\uC138\uC694.',
  },
  {
    title: '\uBE44\uC5B8\uC5B4\uC801 \uD45C\uD604',
    score: '90/100',
    description:
      '\uD3C9\uADE0 155wpm\uC785\uB2C8\uB2E4. \uACB0\uB860 \uBD80\uBD84\uC5D0\uC11C\n\uB294 \uC870\uAE08 \uB354 \uCC9C\uCC9C\uD788 \uB9D0\uC500 \uD574\uBCF4\uC138\uC694.',
  },
] as const

export function AnalysisPage() {
  return (
    <div css={analysisPageStyles.page}>
      <main css={analysisPageStyles.main}>
        <section css={analysisPageStyles.headerSection}>
          <h1 css={analysisPageStyles.title}>{'\uBD84\uC11D \uACB0\uACFC \uB9AC\uD3EC\uD2B8'}</h1>
          <p css={analysisPageStyles.subtitle}>
            {'\uD504\uB808\uC820\uD14C\uC774\uC158\uC758 \uAC15\uC810\uACFC \uBCF4\uC644\uC810\uC744 \uD55C\uB208\uC5D0 \uD655\uC778\uD558\uC138\uC694.'}
          </p>
        </section>

        <section css={analysisPageStyles.grid}>
          <AnalysisScoreCard />
          <AnalysisPreview />
          {metricCards.map((card, index) => (
            <AnalysisMetricCard
              key={card.title}
              title={card.title}
              score={card.score}
              description={card.description}
              columnStart={[1, 4, 7, 10][index] as 1 | 4 | 7 | 10}
            />
          ))}
          <AnalysisInsights />
        </section>
      </main>
    </div>
  )
}
