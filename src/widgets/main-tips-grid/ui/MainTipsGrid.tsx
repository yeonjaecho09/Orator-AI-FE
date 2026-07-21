import { mainTipsGridStyles } from './MainTipsGrid.styles'

const tips = [
  {
    title: '\uC2DC\uC120 \uCC98\uB9AC \uAC15\uD654',
    body:
      '\uCE74\uBA54\uB77C \uC815\uBA74\uC744 \uC751\uC2DC\uD558\uBA70 \uC2E0\uB8B0\n\uAC10\uC744 \uC8FC\uB294 \uC2DC\uC120 \uCC98\uB9AC \uAE30\uBC95\uC744\n\uC5F0\uC2B5\uD574\uBCF4\uC138\uC694.',
    tone: 'blue' as const,
  },
  {
    title: '\uB9D0\uD558\uAE30 \uC18D\uB3C4 \uC870\uC808',
    body:
      '\uC911\uC694\uD55C \uD3EC\uC778\uD2B8\uC5D0\uC11C\uB294 \uC758\uB3C4\uC801\n\uC73C\uB85C \uC18D\uB3C4\uB97C \uB2A6\uCDB0 \uAC15\uC870 \uD6A8\uACFC\n\uB97C \uADF9\uB300\uD654\uD558\uC138\uC694.',
    tone: 'orange' as const,
  },
  {
    title: '\uC81C\uC2A4\uCC98\uC758 \uD65C\uC6A9',
    body:
      '\uC790\uC5F0\uC2A4\uB7EC\uC6B4 \uC190\uC9D3\uC740 \uCCAD\uC911\uC758 \uC9D1\n\uC911\uB825\uC744 \uB192\uC774\uACE0 \uBA54\uC2DC\uC9C0\uB97C \uBA85\uD655\n\uD788 \uD569\uB2C8\uB2E4.',
    tone: 'lightBlue' as const,
  },
]

export function MainTipsGrid() {
  return (
    <section css={mainTipsGridStyles.section}>
      <div css={mainTipsGridStyles.header}>
        <h2 css={mainTipsGridStyles.title}>추천 팁</h2>
      </div>

      <div css={mainTipsGridStyles.grid}>
        {tips.map((tip) => (
          <article key={tip.title} css={mainTipsGridStyles.card}>
            <div css={mainTipsGridStyles.iconBox(tip.tone)}>
              <span css={mainTipsGridStyles.iconGlyph(tip.tone)} />
            </div>
            <h3 css={mainTipsGridStyles.cardTitle}>{tip.title}</h3>
            <p css={mainTipsGridStyles.cardBody}>{tip.body}</p>
          </article>
        ))}
      </div>
    </section>
  )
}
