import { useRecordingSession } from '../../../features/recording/model/RecordingSessionContext'
import { recordingFeedbackCardStyles } from './RecordingFeedbackCard.styles'

export function RecordingFeedbackCard() {
  const { feedbackItems } = useRecordingSession()

  return (
    <section css={recordingFeedbackCardStyles.card}>
      <div css={recordingFeedbackCardStyles.headingWrap}>
        <div css={recordingFeedbackCardStyles.heading}>
          <span css={recordingFeedbackCardStyles.headingIcon} />
          <h2 css={recordingFeedbackCardStyles.headingText}>{'AI \uC2E4\uC2DC\uAC04 \uCF54\uCE6D'}</h2>
        </div>
      </div>

      <div css={recordingFeedbackCardStyles.list}>
        {feedbackItems.map((item) => (
          <article key={item.message} css={recordingFeedbackCardStyles.feedbackItem}>
            <p css={recordingFeedbackCardStyles.feedbackMessage}>{item.message}</p>
            <p css={recordingFeedbackCardStyles.feedbackTime}>{item.timeLabel}</p>
          </article>
        ))}
      </div>
    </section>
  )
}
