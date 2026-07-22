import { useEffect, useMemo, useState } from 'react'
import {
  getCoachingHistory,
  isRecordingApiError,
  type CoachingSessionSummary,
} from '../../../features/recording/model/recordingApi'
import { HistoryPagination } from '../../../widgets/history-pagination'
import { HistorySearch } from '../../../widgets/history-search'
import { HistoryTable } from '../../../widgets/history-table'
import { historyPageStyles } from './HistoryPage.styles'

const pageTitle = '코칭 히스토리'
const pageSubtitle = '스피커로서의 당신의 발전 과정과 기록을 검토하세요.'
const pageSize = 10

function formatDate(value?: string | null) {
  if (!value) {
    return '날짜 없음'
  }

  return new Date(value).toLocaleDateString('ko-KR', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })
}

function formatScore(session: CoachingSessionSummary) {
  const score = session.overallScore

  return typeof score === 'number' ? `${Math.round(score)}점` : '분석 중'
}

function formatTone(session: CoachingSessionSummary): 'blue' | 'gray' {
  const score = session.overallScore ?? 0

  return score >= 80 ? 'blue' : 'gray'
}

export function HistoryPage() {
  const [sessions, setSessions] = useState<CoachingSessionSummary[]>([])
  const [query, setQuery] = useState('')
  const [currentPage, setCurrentPage] = useState(1)
  const [isLoading, setIsLoading] = useState(true)
  const [errorMessage, setErrorMessage] = useState<string | null>(null)

  function handleQueryChange(value: string) {
    setQuery(value)
    setCurrentPage(1)
  }

  useEffect(() => {
    let cancelled = false

    async function loadSessions() {
      try {
        const nextSessions = await getCoachingHistory()

        if (!cancelled) {
          setSessions(nextSessions)
          setErrorMessage(null)
        }
      } catch (error) {
        if (!cancelled) {
          setErrorMessage(
            isRecordingApiError(error) ? error.message : '히스토리 목록을 불러오는 중 오류가 발생했습니다.',
          )
        }
      } finally {
        if (!cancelled) {
          setIsLoading(false)
        }
      }
    }

    void loadSessions()

    return () => {
      cancelled = true
    }
  }, [])

  const filteredSessions = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase()

    if (!normalizedQuery) {
      return sessions
    }

    return sessions.filter((session) =>
      `${session.title ?? ''} ${session.id}`.toLowerCase().includes(normalizedQuery),
    )
  }, [query, sessions])

  const totalPages = Math.max(1, Math.ceil(filteredSessions.length / pageSize))
  const safePage = Math.min(currentPage, totalPages)

  const pagedRows = useMemo(() => {
    const startIndex = (safePage - 1) * pageSize
    const pageSessions = filteredSessions.slice(startIndex, startIndex + pageSize)

    return pageSessions.map((session) => ({
      sessionId: session.id,
      date: formatDate(session.endedAt ?? session.startedAt),
      title: session.title ?? '제목 없는 세션',
      score: formatScore(session),
      tone: formatTone(session),
    }))
  }, [filteredSessions, safePage])

  return (
    <div css={historyPageStyles.page}>
      <main css={historyPageStyles.main}>
        <section css={historyPageStyles.headerSection}>
          <div css={historyPageStyles.copy}>
            <h1 css={historyPageStyles.title}>{pageTitle}</h1>
            <p css={historyPageStyles.subtitle}>{pageSubtitle}</p>
          </div>
          <HistorySearch value={query} onChange={handleQueryChange} />
        </section>

        {isLoading ? (
          <section css={historyPageStyles.statusCard}>히스토리 목록을 불러오는 중입니다...</section>
        ) : errorMessage ? (
          <section css={historyPageStyles.statusCard}>{errorMessage}</section>
        ) : filteredSessions.length === 0 ? (
          <section css={historyPageStyles.statusCard}>
            {query ? '검색 조건에 맞는 세션이 없습니다.' : '아직 저장된 코칭 세션이 없습니다.'}
          </section>
        ) : (
          <section css={historyPageStyles.tableWrap}>
            <HistoryTable rows={pagedRows} />
            <HistoryPagination
              currentPage={safePage}
              onPageChange={setCurrentPage}
              pageSize={pageSize}
              totalCount={filteredSessions.length}
            />
          </section>
        )}
      </main>
    </div>
  )
}
