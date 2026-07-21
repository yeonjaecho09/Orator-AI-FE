import { recordingControlsStyles } from './RecordingControls.styles'

export function RecordingControls() {
  return (
    <div css={recordingControlsStyles.wrap}>
      <button type="button" css={recordingControlsStyles.iconButton} aria-label="previous camera">
        <span css={recordingControlsStyles.cameraIcon} />
      </button>

      <button type="button" css={recordingControlsStyles.iconButton} aria-label="toggle sound">
        <span css={recordingControlsStyles.micIcon} />
      </button>

      <button type="button" css={recordingControlsStyles.stopButton}>
        <span css={recordingControlsStyles.stopMark} />
        <span>{'\uB179\uD654 \uC911\uC9C0'}</span>
      </button>

      <button type="button" css={recordingControlsStyles.iconButton} aria-label="more options">
        <span css={recordingControlsStyles.moreIcon} />
      </button>
    </div>
  )
}
