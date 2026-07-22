import { useRecordingSession } from '../../../features/recording/model/RecordingSessionContext'
import { recordingVideoPanelStyles } from './RecordingVideoPanel.styles'

export function RecordingVideoPanel() {
  const { connectionState, errorMessage, isVideoReady, startMessage, videoRef } = useRecordingSession()

  return (
    <section css={recordingVideoPanelStyles.panel}>
      <video ref={videoRef} css={recordingVideoPanelStyles.video} autoPlay muted playsInline />

      <div css={recordingVideoPanelStyles.statusBadge(connectionState)}>
        {connectionState === 'connected'
          ? '서버 연결됨'
          : connectionState === 'error'
            ? '연결 확인 필요'
            : '세션 연결 중'}
      </div>

      {!errorMessage && !isVideoReady ? (
        <div css={recordingVideoPanelStyles.previewOverlay}>
          <p css={recordingVideoPanelStyles.previewTitle}>카메라 미리보기를 연결하는 중입니다</p>
          <p css={recordingVideoPanelStyles.previewBody}>권한 허용 후 첫 프레임을 불러오고 있습니다.</p>
        </div>
      ) : null}

      {errorMessage ? (
        <div css={recordingVideoPanelStyles.fallback}>
          <p css={recordingVideoPanelStyles.fallbackTitle}>실제 녹화 화면 영역</p>
          <p css={recordingVideoPanelStyles.fallbackBody}>{errorMessage}</p>
        </div>
      ) : (
        <div css={recordingVideoPanelStyles.helperCopy}>
          <p css={recordingVideoPanelStyles.helperTitle}>실시간 코칭 입력 수집 중</p>
          <p css={recordingVideoPanelStyles.helperBody}>{startMessage}</p>
        </div>
      )}
    </section>
  )
}
