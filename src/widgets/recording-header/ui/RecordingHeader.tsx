import { recordingHeaderStyles } from './RecordingHeader.styles'

export function RecordingHeader() {
  return (
    <header css={recordingHeaderStyles.root}>
      <div css={recordingHeaderStyles.status}>
        <span css={recordingHeaderStyles.dot} />
        <h1 css={recordingHeaderStyles.title}>{'\uC2E4\uC2DC\uAC04 \uCF54\uCE6D - \uB179\uD654 \uC911'}</h1>
      </div>

      <div css={recordingHeaderStyles.timer}>
        <span css={recordingHeaderStyles.timerIcon} />
        <span css={recordingHeaderStyles.timerText}>08:57</span>
      </div>
    </header>
  )
}
