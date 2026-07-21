import { analysisInsightsStyles } from './AnalysisInsights.styles'

const insights = Array.from({ length: 4 }, () => ({
  title: '\uC2DC\uC120 \uCC98\uB9AC\uC5D0 \uB300\uD55C \uD301',
  body:
    "\uD575\uC2EC \uD0A4\uC6CC\uB4DC\uB97C \uB9D0\uD558\uAE30 \uC9C1\uC804 1\uCD08\uAC04 '\uC804\uB7B5\uC801 \uBA48\uCD98(Pause)'\uC744 \uC0AC\uC6A9\uD558\uBA74 \uCCAD\uC911\uC758 \uC9D1\uC911\uB3C4\uB97C \uB192\uC77C \uC218 \uC788\uC2B5\uB2C8\uB2E4. \uD2B9\uD788 \uC218\uCE58 \uB370\uC774\uD130\uB97C \uC5B8\uAE09\uD560 \uB54C \uC720\uC6A9\uD569\uB2C8\uB2E4.",
}))

export function AnalysisInsights() {
  return (
    <section css={analysisInsightsStyles.section}>
      <div css={analysisInsightsStyles.inner}>
        <div css={analysisInsightsStyles.heading}>
          <span css={analysisInsightsStyles.headingIcon} />
          <h2 css={analysisInsightsStyles.headingText}>{'AI \uCF54\uCE6D \uC778\uC0AC\uC774\uD2B8'}</h2>
        </div>

        <div css={analysisInsightsStyles.grid}>
          {insights.map((item, index) => (
            <article key={`${item.title}-${index}`} css={analysisInsightsStyles.item}>
              <div css={analysisInsightsStyles.itemIconWrap}>
                <span css={analysisInsightsStyles.itemIcon} />
              </div>
              <div css={analysisInsightsStyles.itemCopy}>
                <h3 css={analysisInsightsStyles.itemTitle}>{item.title}</h3>
                <p css={analysisInsightsStyles.itemBody}>{item.body}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
