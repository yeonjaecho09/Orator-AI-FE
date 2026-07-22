import { mainProgressPanelStyles } from './MainProgressPanel.styles'

const rows = [
  ['07/21', '엘리베이터 피치', '82점', '시선 처리 개선'],
  ['07/19', '팀 주간 공유', '78점', '속도 안정화 필요'],
  ['07/17', '고객 제안 발표', '85점', '도입부 강점 유지'],
]

export function MainProgressPanel() {
  return (
    <section css={mainProgressPanelStyles.panel}>
      <div css={mainProgressPanelStyles.header}>
        <h2 css={mainProgressPanelStyles.title}>최근 진행 현황</h2>
        <p css={mainProgressPanelStyles.subtitle}>최근 분석 기록과 개선 포인트</p>
      </div>

      <div css={mainProgressPanelStyles.table}>
        <div css={mainProgressPanelStyles.row(true)}>
          <span>날짜</span>
          <span>세션</span>
          <span>점수</span>
          <span>코멘트</span>
        </div>
        {rows.map((row) => (
          <div key={row[0] + row[1]} css={mainProgressPanelStyles.row()}>
            {row.map((cell) => (
              <span key={cell}>{cell}</span>
            ))}
          </div>
        ))}
      </div>
    </section>
  )
}
