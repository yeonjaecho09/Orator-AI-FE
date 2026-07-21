import { recordingMetricsCardStyles } from './RecordingMetricsCard.styles'

const metrics = [
  { label: '\uBAA9\uC18C\uB9AC \uD06C\uAE30', status: '\uC801\uC815', tone: 'blue' as const },
  { label: '\uB9D0\uD558\uAE30 \uC18D\uB3C4', status: '120 wpm', tone: 'plain' as const },
  { label: '\uC2DC\uC120 \uCC98\uB9AC', status: '\uC6B0\uC218', tone: 'bluePill' as const },
  { label: '\uBE44\uC5B8\uC5B4\uC801 \uD45C\uD604', status: '\uC790\uC5F0\uC2A4\uB7EC\uC6C0', tone: 'grayPill' as const },
] as const

export function RecordingMetricsCard() {
  return (
    <section css={recordingMetricsCardStyles.card}>
      <div css={recordingMetricsCardStyles.heading}>
        <span css={recordingMetricsCardStyles.headingIcon} />
        <h2 css={recordingMetricsCardStyles.headingText}>{'\uB77C\uC774\uBE0C \uBA54\uD2B8\uB9AD'}</h2>
      </div>

      <div css={recordingMetricsCardStyles.list}>
        {metrics.map((metric, index) => (
          <div
            key={metric.label}
            css={recordingMetricsCardStyles.metric(index > 0 && index < 3, index === 3)}
          >
            <div css={recordingMetricsCardStyles.metricRow}>
              <span css={recordingMetricsCardStyles.metricLabel}>{metric.label}</span>
              <span css={recordingMetricsCardStyles.metricStatus(metric.tone)}>{metric.status}</span>
            </div>
            {index < 3 ? <span css={recordingMetricsCardStyles.progressBar} /> : null}
          </div>
        ))}
      </div>
    </section>
  )
}
