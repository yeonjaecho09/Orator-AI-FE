import { recordingFeedbackCardStyles } from './RecordingFeedbackCard.styles'

const feedbackItems = [
  {
    message:
      '"\uB9D0\uD558\uAE30 \uC18D\uB3C4: 120 wpm\uC73C\uB85C \uC544\n\uC8FC \uC774\uC0C1\uC801\uC778 \uC18D\uB3C4\uB97C \uC720\uC9C0\uD558\uACE0 \uC788\n\uC2B5\uB2C8\uB2E4."',
    time: '12\uCD08 \uC804',
  },
  {
    message:
      '"\uBAA9\uC18C\uB9AC \uD06C\uAE30: \uD604\uC7AC \uBAA9\uC18C\uB9AC\uAC00 \uB2E4\n\uC18C \uC791\uC2B5\uB2C8\uB2E4. \uBCF5\uC2DD \uD638\uD761\uC744 \uD1B5\uD574\n\uC131\uB7C9\uC744 \uC870\uAE08 \uB354 \uD0A4\uC6CC\uBCF4\uC138\uC694."',
    time: '\uBC29\uAE08 \uC804',
  },
  {
    message:
      '"\uBE44\uC5B8\uC5B4\uC801 \uD45C\uD604: \uC801\uC808\uD55C \uC190\uC9D3\uC744\n\uC11E\uC5B4\uC8FC\uC2DC\uBA74 \uBA54\uC2DC\uC9C0 \uC804\uB2EC\uB825\uC774 \uB354\n\uC6B1 \uB192\uC544\uC9C8 \uAC83 \uAC19\uC2B5\uB2C8\uB2E4."',
    time: '\uBC29\uAE08 \uC804',
  },
] as const

export function RecordingFeedbackCard() {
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
            <p css={recordingFeedbackCardStyles.feedbackTime}>{item.time}</p>
          </article>
        ))}
      </div>
    </section>
  )
}
