import { useNavigate } from 'react-router-dom'
import { useRecordingSession } from '../../../features/recording/model/RecordingSessionContext'
import { buildAnalysisRoute } from '../../../shared/routing/routes'
import { recordingControlsStyles } from './RecordingControls.styles'

export function RecordingControls() {
  const navigate = useNavigate()
  const { isRecording, stopRecording } = useRecordingSession()

  async function handleStop() {
    const result = await stopRecording()

    if (result.ok && result.session?.id) {
      navigate(buildAnalysisRoute(result.session.id))
    }
  }

  return (
    <div css={recordingControlsStyles.wrap}>
      <button type="button" css={recordingControlsStyles.iconButton} aria-label="camera status">
        <span css={recordingControlsStyles.cameraIcon} />
      </button>

      <button type="button" css={recordingControlsStyles.iconButton} aria-label="microphone status">
        <span css={recordingControlsStyles.micIcon} />
      </button>

      <button type="button" css={recordingControlsStyles.stopButton} onClick={() => void handleStop()}>
        <span css={recordingControlsStyles.stopMark} />
        <span>{isRecording ? '녹화 중지' : '분석 보기'}</span>
      </button>

      <button type="button" css={recordingControlsStyles.iconButton} aria-label="more options">
        <span css={recordingControlsStyles.moreIcon} />
      </button>
    </div>
  )
}
