import { useEffect, useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import {
  buildRecordingWebSocketUrl,
  getCoachingAnalysis,
  getCoachingSession,
  isRecordingApiError,
  type CoachingAnalysis,
  type CoachingSession,
} from '../../../features/recording/model/recordingApi'
import { AnalysisInsights } from '../../../widgets/analysis-insights'
import { AnalysisMetricCard } from '../../../widgets/analysis-metric-card'
import { AnalysisPreview } from '../../../widgets/analysis-preview'
import { AnalysisScoreCard } from '../../../widgets/analysis-score-card'
import { analysisPageStyles } from './AnalysisPage.styles'

type AnalysisInsightItem = {
  body: string
  title: string
}

type ReportReadyEvent = {
  data?: {
    report?: CoachingSession['report']
    sessionId?: string
  }
  event: 'report.ready'
  sentAt?: string
}

function formatScore(value?: number | null) {
  return `${Math.round(value ?? 0)}/100`
}

function describeMetric(title: string, score?: number | null) {
  const safeScore = Math.round(score ?? 0)

  if (safeScore >= 75) {
    return {
      status: '우수',
      description: `${title} 항목이 안정적으로 유지되었습니다. 현재 강점을 다음 발표에서도 그대로 반복해 보세요.`,
    }
  }

  if (safeScore >= 45) {
    return {
      status: '안정적',
      description: `${title} 항목은 기본 흐름이 좋았습니다. 전달 구간에서만 조금 더 의도적으로 조절하면 더 좋아집니다.`,
    }
  }

  return {
    status: '보완 필요',
    description: `${title} 항목의 변동이 큰 편이었습니다. 다음 리허설에서는 이 지표를 우선으로 개선해 보세요.`,
  }
}

function formatMeta(session: CoachingSession | null) {
  const startedAt = session?.startedAt ? new Date(session.startedAt) : null
  const endedAt = session?.endedAt ? new Date(session.endedAt) : null

  if (!startedAt) {
    return '분석 정보 없음'
  }

  const started = startedAt.toLocaleString('ko-KR', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  })

  if (!endedAt) {
    return `${started} 시작`
  }

  const durationMinutes = Math.max(1, Math.round((endedAt.getTime() - startedAt.getTime()) / 60000))
  return `${started} · ${durationMinutes}분 세션`
}

function buildInsightItems(analysis: CoachingAnalysis | null, session: CoachingSession | null): AnalysisInsightItem[] {
  const aiResult = analysis?.aiAnalysis?.ok ? analysis.aiAnalysis.result : undefined
  const liveTips = session?.report?.liveTips ?? []
  const strengths = aiResult?.strengths ?? []
  const risks = aiResult?.risks ?? []
  const nextActions = aiResult?.nextActions ?? []
  const summary = aiResult?.summary

  const items: AnalysisInsightItem[] = []

  if (summary) {
    items.push({ title: 'AI 요약', body: summary })
  }

  items.push(...strengths.map((item) => ({ title: '강점', body: item })))
  items.push(...risks.map((item) => ({ title: '주의 사항', body: item })))
  items.push(...nextActions.map((item) => ({ title: '다음 액션', body: item })))
  items.push(...liveTips.map((item) => ({ title: '라이브 팁', body: item })))

  return items.length > 0
    ? items.slice(0, 4)
    : [{ title: '안내', body: '현재 세션의 최종 분석 인사이트가 아직 준비되지 않았습니다.' }]
}

function getAnalysisStatusMessage(analysis: CoachingAnalysis | null) {
  const aiAnalysis = analysis?.aiAnalysis

  if (!analysis) {
    return '분석 결과를 확인할 세션을 준비하는 중입니다.'
  }

  if (!aiAnalysis) {
    return '최종 분석 결과를 준비하는 중입니다. 잠시 뒤 자동으로 갱신됩니다.'
  }

  if (aiAnalysis.status === 'completed') {
    return `Gemini 분석 완료${aiAnalysis.model ? ` · ${aiAnalysis.model}` : ''}`
  }

  if (aiAnalysis.status === 'failed') {
    return aiAnalysis.error ?? '최종 분석 생성에 실패했습니다.'
  }

  if (aiAnalysis.status === 'skipped') {
    return aiAnalysis.error ?? '최종 분석이 건너뛰어졌습니다.'
  }

  return '최종 분석 결과를 준비하는 중입니다.'
}

function shouldWaitForFinalAnalysis(analysis: CoachingAnalysis | null) {
  return !analysis?.aiAnalysis || analysis.aiAnalysis.status === 'failed'
}

function resolvePlaybackUrl(url?: string | null) {
  return url ?? null
}

export function AnalysisPage() {
  const [searchParams] = useSearchParams()
  const sessionId = searchParams.get('sessionId')
  const [session, setSession] = useState<CoachingSession | null>(null)
  const [analysis, setAnalysis] = useState<CoachingAnalysis | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [errorMessage, setErrorMessage] = useState<string | null>(null)
  const [isWaitingForFinalAnalysis, setIsWaitingForFinalAnalysis] = useState(false)

  useEffect(() => {
    let cancelled = false

    async function loadAnalysis() {
      if (!sessionId) {
        setErrorMessage('분석할 세션 ID가 없습니다. 녹화 종료 후 다시 진입해 주세요.')
        setIsLoading(false)
        return
      }

      try {
        const [nextSession, nextAnalysis] = await Promise.all([
          getCoachingSession(sessionId),
          getCoachingAnalysis(sessionId),
        ])

        if (!cancelled) {
          setSession(nextSession)
          setAnalysis(nextAnalysis)
          setIsWaitingForFinalAnalysis(shouldWaitForFinalAnalysis(nextAnalysis))
          setErrorMessage(null)
        }
      } catch (error) {
        if (!cancelled) {
          setErrorMessage(
            isRecordingApiError(error) ? error.message : '분석 결과를 불러오는 중 오류가 발생했습니다.',
          )
        }
      } finally {
        if (!cancelled) {
          setIsLoading(false)
        }
      }
    }

    void loadAnalysis()

    return () => {
      cancelled = true
    }
  }, [sessionId])

  useEffect(() => {
    if (!sessionId || !isWaitingForFinalAnalysis) {
      return
    }

    const socket = new WebSocket(buildRecordingWebSocketUrl(sessionId))

    socket.onmessage = (event) => {
      try {
        const payload = JSON.parse(String(event.data)) as ReportReadyEvent

        if (payload.event !== 'report.ready') {
          return
        }

        const report = payload.data?.report

        setSession((current) =>
          current
            ? {
                ...current,
                report: report ?? current.report,
              }
            : current,
        )

        if (report) {
          setAnalysis((current) => ({
            aiAnalysis: report.aiAnalysis ?? null,
            categories: report.aiAnalysis?.ok ? report.aiAnalysis.result?.categoryScores : report.categories,
            overallScore:
              report.aiAnalysis?.ok ? report.aiAnalysis.result?.overallScore ?? report.overallScore : report.overallScore,
            recording: current?.recording ?? session?.recording ?? null,
            sessionId,
            sessionStatus: 'completed',
            transcriptPreview: report.transcriptPreview ?? [],
          }))
        }

        setIsWaitingForFinalAnalysis(false)
      } catch {
        setErrorMessage((current) => current ?? '최종 분석 WebSocket 이벤트를 해석하지 못했습니다.')
      }
    }

    socket.onerror = () => {
      setErrorMessage((current) => current ?? '최종 분석 결과 WebSocket 연결에 실패했습니다.')
    }

    return () => {
      socket.close()
    }
  }, [isWaitingForFinalAnalysis, sessionId])

  const categories =
    (analysis?.aiAnalysis?.ok ? analysis.aiAnalysis.result?.categoryScores : undefined) ?? analysis?.categories

  const metricCards = useMemo(
    () =>
      [
        { title: '목소리 크기', value: categories?.volume },
        { title: '말하기 속도', value: categories?.speechRate },
        { title: '시선 처리', value: categories?.gaze },
        { title: '자세 안정성', value: categories?.postureStability },
      ].map((metric, index) => {
        const detail = describeMetric(metric.title, metric.value)

        return {
          columnStart: [1, 4, 7, 10][index] as 1 | 4 | 7 | 10,
          description: detail.description,
          score: formatScore(metric.value),
          status: detail.status,
          title: metric.title,
        }
      }),
    [categories?.gaze, categories?.postureStability, categories?.speechRate, categories?.volume],
  )

  const insightItems = useMemo(
    () =>
      buildInsightItems(analysis, session),
    [analysis, session],
  )

  const overallScore = Math.round(analysis?.overallScore ?? 0)

  const subtitle = isLoading
    ? '세션 분석 결과를 불러오는 중입니다.'
    : errorMessage
      ? errorMessage
      : getAnalysisStatusMessage(analysis)

  const fallbackMessage =
    analysis?.aiAnalysis?.status === 'failed'
      ? analysis.aiAnalysis.error ?? '최종 분석 생성에 실패했습니다.'
      : analysis?.aiAnalysis?.status === 'skipped'
        ? analysis.aiAnalysis.error ?? 'AI 키가 설정되지 않아 최종 분석이 건너뛰어졌습니다.'
        : isWaitingForFinalAnalysis
          ? '최종 분석 결과를 기다리는 중입니다. 결과가 준비되면 화면이 자동으로 갱신됩니다.'
          : null

  return (
    <div css={analysisPageStyles.page}>
      <main css={analysisPageStyles.main}>
        <section css={analysisPageStyles.headerSection}>
          <h1 css={analysisPageStyles.title}>분석 결과 리포트</h1>
          <p css={analysisPageStyles.subtitle}>{subtitle}</p>
        </section>

        {isLoading ? (
          <section css={analysisPageStyles.statusCard}>분석 결과를 불러오는 중입니다...</section>
        ) : errorMessage ? (
          <section css={analysisPageStyles.statusCard}>{errorMessage}</section>
        ) : (
          <>
            {fallbackMessage ? (
              <section css={analysisPageStyles.statusCard}>{fallbackMessage}</section>
            ) : null}

            <section css={analysisPageStyles.grid}>
              <AnalysisScoreCard score={overallScore} />
              <AnalysisPreview
                title={session?.title ?? '프레젠테이션 보기'}
                meta={formatMeta(session)}
                playbackUrl={resolvePlaybackUrl(analysis?.recording?.playbackUrl ?? session?.recording?.playbackUrl)}
              />
              {metricCards.map((card) => (
                <AnalysisMetricCard
                  key={card.title}
                  title={card.title}
                  score={card.score}
                  description={card.description}
                  status={card.status}
                  columnStart={card.columnStart}
                />
              ))}
              <AnalysisInsights items={insightItems} />
            </section>
          </>
        )}
      </main>
    </div>
  )
}
