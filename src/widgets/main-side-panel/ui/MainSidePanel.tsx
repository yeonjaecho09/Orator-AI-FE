import { mainSidePanelStyles } from './MainSidePanel.styles'

const feedbackItems = [
  { title: '월간 피치', date: '2024.05.15', score: '92', muted: false },
  { title: '고객사 소개', date: '2024.05.12', score: '78', muted: true },
  { title: '테크 토크', date: '2024.05.08', score: '85', muted: false },
  { title: '테크 토크', date: '2024.05.08', score: '85', muted: false },
  { title: '테크 토크', date: '2024.05.08', score: '85', muted: false },
  { title: '테크 토크', date: '2024.05.08', score: '85', muted: false },
  { title: '테크 토크', date: '2024.05.08', score: '85', muted: false },
  { title: '테크 토크', date: '2024.05.08', score: '85', muted: false },
  { title: '테크 토크', date: '2024.05.08', score: '85', muted: false },
]

export function MainSidePanel() {
  return (
    <aside css={mainSidePanelStyles.panel}>
      <div css={mainSidePanelStyles.heading}>
        <h2 css={mainSidePanelStyles.headingText}>최근 피드백</h2>
      </div>

      <div css={mainSidePanelStyles.feedbackList}>
        {feedbackItems.map((item, index) => (
          <article key={`${item.title}-${index}`} css={mainSidePanelStyles.feedbackItem(item.muted)}>
            <div css={mainSidePanelStyles.feedbackCopy}>
              <p css={mainSidePanelStyles.feedbackTitle}>{item.title}</p>
              <p css={mainSidePanelStyles.feedbackDate}>{item.date}</p>
            </div>
            <div css={mainSidePanelStyles.scoreBadge(item.muted)}>{item.score}</div>
          </article>
        ))}
      </div>
    </aside>
  )
}
