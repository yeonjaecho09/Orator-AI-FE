import { useRecordingSession } from '../../../features/recording/model/RecordingSessionContext'
import { recordingHeaderStyles } from './RecordingHeader.styles'

export function RecordingHeader() {
  const { connectionState, isRecording, sessionId, timerLabel } = useRecordingSession()

  return (
    <header css={recordingHeaderStyles.root}>
      <div css={recordingHeaderStyles.status}>
        <span css={recordingHeaderStyles.dot(isRecording, connectionState)} />
        <div css={recordingHeaderStyles.titleWrap}>
          <h1 css={recordingHeaderStyles.title}>
            {isRecording ? '실시간 코칭 - 녹화 중' : '실시간 코칭 - 종료됨'}
          </h1>
          <p css={recordingHeaderStyles.caption}>
            {sessionId ? `세션 ID ${sessionId}` : '세션을 준비하고 있습니다.'}
          </p>
        </div>
      </div>

      <div css={recordingHeaderStyles.timer}>
        <span css={recordingHeaderStyles.timerIcon} />
        <span css={recordingHeaderStyles.timerText}>{timerLabel}</span>
      </div>
    </header>
  )
}
