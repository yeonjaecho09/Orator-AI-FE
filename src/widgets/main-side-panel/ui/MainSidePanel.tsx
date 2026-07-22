import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  getRecentCoachingSessions,
  isRecordingApiError,
  type CoachingSessionSummary,
} from '../../../features/recording/model/recordingApi'
import { buildAnalysisRoute } from '../../../shared/routing/routes'
import { mainSidePanelStyles } from './MainSidePanel.styles'

const headingLabel = '최근 피드백'

function formatDate(value?: string | null) {
  if (!value) {
    return '날짜 없음'
  }

  return new Date(value).toLocaleDateString('ko-KR', {
    month: '2-digit',
    day: '2-digit',
  })
}

function formatScore(session: CoachingSessionSummary) {
  return typeof session.overallScore === 'number' ? `${Math.round(session.overallScore)}` : '대기'
}

function isMuted(session: CoachingSessionSummary) {
  return session.aiAnalysisStatus !== 'completed'
}

export function MainSidePanel() {
  const [sessions, setSessions] = useState<CoachingSessionSummary[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [errorMessage, setErrorMessage] = useState<string | null>(null)

  useEffect(() => {
    let cancelled = false

    async function loadRecentSessions() {
      try {
        const nextSessions = await getRecentCoachingSessions()

        if (!cancelled) {
          setSessions(nextSessions)
          setErrorMessage(null)
        }
      } catch (error) {
        if (!cancelled) {
          setErrorMessage(
            isRecordingApiError(error) ? error.message : '최근 피드백을 불러오는 중 오류가 발생했습니다.',
          )
        }
      } finally {
        if (!cancelled) {
          setIsLoading(false)
        }
      }
    }

    void loadRecentSessions()

    return () => {
      cancelled = true
    }
  }, [])

  const feedbackItems = useMemo(
    () =>
      sessions.slice(0, 8).map((session) => ({
        date: formatDate(session.endedAt ?? session.startedAt ?? session.createdAt),
        muted: isMuted(session),
        score: formatScore(session),
        sessionId: session.id,
        title: session.title ?? '제목 없는 세션',
      })),
    [sessions],
  )

  return (
    <aside css={mainSidePanelStyles.panel}>
      <div css={mainSidePanelStyles.heading}>
        <h2 css={mainSidePanelStyles.headingText}>{headingLabel}</h2>
      </div>

      <div css={mainSidePanelStyles.feedbackList}>
        {isLoading ? <p css={mainSidePanelStyles.statusText}>최근 피드백을 불러오는 중입니다...</p> : null}

        {!isLoading && errorMessage ? <p css={mainSidePanelStyles.statusText}>{errorMessage}</p> : null}

        {!isLoading && !errorMessage && feedbackItems.length === 0 ? (
          <p css={mainSidePanelStyles.statusText}>아직 확인할 피드백이 없습니다.</p>
        ) : null}

        {!isLoading && !errorMessage
          ? feedbackItems.map((item, index) => (
              <Link
                key={`${item.sessionId}-${index}`}
                css={mainSidePanelStyles.feedbackItem(item.muted)}
                to={buildAnalysisRoute(item.sessionId)}
              >
                <div css={mainSidePanelStyles.feedbackCopy}>
                  <p css={mainSidePanelStyles.feedbackTitle}>{item.title}</p>
                  <p css={mainSidePanelStyles.feedbackDate}>{item.date}</p>
                </div>
                <div css={mainSidePanelStyles.scoreBadge(item.muted)}>{item.score}</div>
              </Link>
            ))
          : null}
      </div>
    </aside>
  )
}
