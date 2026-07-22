import { RecordingHeader } from '../../../widgets/recording-header'
import { RecordingControls } from '../../../widgets/recording-controls'
import { RecordingFeedbackCard } from '../../../widgets/recording-feedback-card'
import { RecordingMetricsCard } from '../../../widgets/recording-metrics-card'
import { RecordingVideoPanel } from '../../../widgets/recording-video-panel'
import { RecordingSessionProvider } from '../../../features/recording/model/RecordingSessionContext'
import { recordingPageStyles } from './RecordingPage.styles'

export function RecordingPage() {
  return (
    <RecordingSessionProvider>
      <div css={recordingPageStyles.page}>
        <div css={recordingPageStyles.ambientGlow} aria-hidden="true" />
        <div css={recordingPageStyles.overlayGlow} aria-hidden="true" />

        <div css={recordingPageStyles.main}>
          <RecordingHeader />

          <div css={recordingPageStyles.content}>
            <RecordingVideoPanel />

            <aside css={recordingPageStyles.sidebar}>
              <RecordingMetricsCard />
              <RecordingFeedbackCard />
            </aside>
          </div>

          <div css={recordingPageStyles.progressBar} aria-hidden="true" />
        </div>

        <RecordingControls />
      </div>
    </RecordingSessionProvider>
  )
}
