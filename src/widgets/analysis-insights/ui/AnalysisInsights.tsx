import { analysisInsightsStyles } from './AnalysisInsights.styles'

type InsightItem = {
  body: string
  title: string
}

type AnalysisInsightsProps = {
  items: InsightItem[]
}

export function AnalysisInsights({ items }: AnalysisInsightsProps) {
  return (
    <section css={analysisInsightsStyles.section}>
      <div css={analysisInsightsStyles.inner}>
        <div css={analysisInsightsStyles.heading}>
          <span css={analysisInsightsStyles.headingIcon} />
          <h2 css={analysisInsightsStyles.headingText}>AI 코칭 인사이트</h2>
        </div>

        <div css={analysisInsightsStyles.grid}>
          {items.map((item, index) => (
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
