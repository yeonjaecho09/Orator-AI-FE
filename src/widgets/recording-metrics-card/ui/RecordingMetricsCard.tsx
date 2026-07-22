import { useRecordingSession } from '../../../features/recording/model/RecordingSessionContext'
import { recordingMetricsCardStyles } from './RecordingMetricsCard.styles'

const metricLabels = {
  volume: '목소리 크기',
  speechRate: '말하기 속도',
  gaze: '시선 처리',
  postureStability: '자세 안정성',
} as const

export function RecordingMetricsCard() {
  const { metrics } = useRecordingSession()

  return (
    <section css={recordingMetricsCardStyles.card}>
      <div css={recordingMetricsCardStyles.heading}>
        <span css={recordingMetricsCardStyles.headingIcon} />
        <h2 css={recordingMetricsCardStyles.headingText}>라이브 메트릭</h2>
      </div>

      <div css={recordingMetricsCardStyles.list}>
        {metrics.map((metric, index) => (
          <div
            key={metric.key}
            css={recordingMetricsCardStyles.metric(index > 0 && index < 3, index === 3)}
          >
            <div css={recordingMetricsCardStyles.metricRow}>
              <span css={recordingMetricsCardStyles.metricLabel}>{metricLabels[metric.key]}</span>
              <span css={recordingMetricsCardStyles.metricStatus(metric.tone)}>{metric.displayValue}</span>
            </div>
            {index < 3 ? (
              <span css={recordingMetricsCardStyles.progressTrack}>
                <span css={recordingMetricsCardStyles.progressFill(metric.progress)} />
              </span>
            ) : null}
          </div>
        ))}
      </div>
    </section>
  )
}
