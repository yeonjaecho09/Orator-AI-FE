import { notifyUnauthorized } from '../../auth/model/authSessionEvents'

type ApiFailure = {
  code?: string
  error?: string
  ok: false
}

type ApiSuccess<TData extends object = object> = {
  ok: true
} & TData

type ApiResponse<TData extends object = object> = ApiSuccess<TData> | ApiFailure

type MetricSummary = {
  confidence?: number | null
  gaze?: number | null
  postureStability?: number | null
  speechRate?: number | null
  volume?: number | null
}

export type SessionRecording = {
  downloadUrl?: string
  durationMs?: number
  fileName?: string
  mimeType?: string
  playbackUrl?: string
  recordedAt?: string
  sizeBytes?: number
  storagePath?: string
}

type TranscriptPreviewEntry = {
  confidence?: number
  durationMs?: number
  id: string
  source?: string
  text: string
  timestamp?: string
}

type AiAnalysisResult = {
  categoryScores?: {
    gaze?: number
    postureStability?: number
    speechRate?: number
    volume?: number
  }
  nextActions?: string[]
  overallScore?: number
  risks?: string[]
  strengths?: string[]
  summary?: string
}

type AiAnalysis =
  | {
      analyzedAt?: string
      model?: string
      ok: true
      provider?: string
      result?: AiAnalysisResult
      status: 'completed'
    }
  | {
      analyzedAt?: string
      error?: string
      ok: false
      status: 'failed' | 'skipped'
    }

export type RecordingMetricPayload = {
  confidence?: number
  gaze: number
  notes?: string
  postureStability: number
  source?: 'client' | 'server'
  speechRate: number
  timestamp: string
  volume: number
}

export type TranscriptChunkPayload = {
  confidence?: number
  durationMs?: number
  source?: 'client' | 'server'
  text: string
  timestamp: string
}

export type RecordingSessionPayload = {
  captureMode: 'camera'
  locale: string
  notes: string
  title: string
}

export type CoachingSessionSummary = {
  aiAnalysisStatus?: 'completed' | 'failed' | 'skipped' | null
  createdAt?: string
  endedAt?: string | null
  id: string
  metricSummary?: MetricSummary | null
  overallScore?: number | null
  startedAt?: string
  status?: string
  title?: string
  transcriptCount?: number
}

export type CoachingSession = {
  createdAt?: string
  endedAt?: string | null
  id: string
  latestMetrics?: {
    confidence?: number | null
    gaze?: number | null
    notes?: string
    postureStability?: number | null
    source?: string
    speechRate?: number | null
    timestamp?: string
    volume?: number | null
  } | null
  metricSummary?: MetricSummary | null
  recording?: SessionRecording | null
  report?: {
    aiAnalysis?: AiAnalysis | null
    aiReadyPayload?: Record<string, unknown>
    categories?: MetricSummary | null
    liveTips?: string[]
    overallScore?: number | null
    status?: string
    transcriptPreview?: TranscriptPreviewEntry[]
  }
  startedAt?: string
  status?: string
  title?: string
  transcriptCount?: number
  userId?: string
}

export type CoachingAnalysis = {
  aiAnalysis?: AiAnalysis | null
  categories?: MetricSummary | null
  overallScore?: number | null
  recording?: SessionRecording | null
  sessionId: string
  sessionStatus?: string
  transcriptPreview?: TranscriptPreviewEntry[]
}

export class RecordingApiError extends Error {
  code?: string
  status: number

  constructor(message: string, status: number, code?: string) {
    super(message)
    this.name = 'RecordingApiError'
    this.status = status
    this.code = code
  }
}

const apiBaseUrl = (import.meta.env.VITE_API_BASE_URL ?? '').replace(/\/$/, '')
const sessionPath = import.meta.env.VITE_RECORDING_SESSION_PATH ?? '/api/coaching/sessions'
const historyPath = '/api/coaching/history'

function getDefaultErrorMessage(status: number) {
  if (status === 400) {
    return '요청 형식이 올바르지 않습니다.'
  }

  if (status === 401) {
    return '로그인이 필요합니다. 다시 로그인해 주세요.'
  }

  if (status === 404) {
    return '요청한 세션을 찾을 수 없습니다.'
  }

  if (status === 405) {
    return '지원하지 않는 요청 방식입니다.'
  }

  if (status >= 500) {
    return '서버 처리 중 오류가 발생했습니다.'
  }

  return `요청 처리에 실패했습니다. (${status})`
}

function assertSuccess<TData extends object>(
  payload: ApiResponse<TData> | null,
  status: number,
): asserts payload is ApiSuccess<TData> {
  if (payload?.ok) {
    return
  }

  throw new RecordingApiError(
    payload?.error ?? getDefaultErrorMessage(status),
    status,
    payload?.code,
  )
}

function getFailurePayload<TData extends object>(payload: ApiResponse<TData> | null): ApiFailure | null {
  if (!payload || payload.ok) {
    return null
  }

  return payload
}

async function request<TData extends object>(path: string, init: RequestInit): Promise<ApiSuccess<TData>> {
  let response: Response

  try {
    response = await fetch(`${apiBaseUrl}${path}`, {
      ...init,
      credentials: 'include',
      headers: {
        'Content-Type': 'application/json',
        ...(init.headers ?? {}),
      },
    })
  } catch {
    throw new RecordingApiError('백엔드 서버에 연결할 수 없습니다. 서버 실행 상태를 확인해 주세요.', 0)
  }

  const isJson = response.headers.get('content-type')?.includes('application/json')
  const payload = isJson ? ((await response.json()) as ApiResponse<TData>) : null
  const failure = getFailurePayload(payload)

  if (response.status === 401) {
    notifyUnauthorized()
  }

  if (!response.ok) {
    throw new RecordingApiError(
      failure?.error ?? getDefaultErrorMessage(response.status),
      response.status,
      failure?.code,
    )
  }

  assertSuccess(payload, response.status)
  return payload
}

async function uploadBinary<TData extends object>(
  path: string,
  body: Blob,
  headers: Record<string, string>,
): Promise<ApiSuccess<TData>> {
  let response: Response

  try {
    response = await fetch(`${apiBaseUrl}${path}`, {
      method: 'PUT',
      body,
      credentials: 'include',
      headers,
    })
  } catch {
    throw new RecordingApiError('백엔드 서버에 연결할 수 없습니다. 서버 실행 상태를 확인해 주세요.', 0)
  }

  const isJson = response.headers.get('content-type')?.includes('application/json')
  const payload = isJson ? ((await response.json()) as ApiResponse<TData>) : null
  const failure = getFailurePayload(payload)

  if (response.status === 401) {
    notifyUnauthorized()
  }

  if (!response.ok) {
    throw new RecordingApiError(
      failure?.error ?? getDefaultErrorMessage(response.status),
      response.status,
      failure?.code,
    )
  }

  assertSuccess(payload, response.status)
  return payload
}

function buildPath(sessionId: string, suffix: string) {
  return `${sessionPath}/${sessionId}${suffix}`
}

export function getRecordingApiBaseUrl() {
  return apiBaseUrl
}

export function isRecordingApiError(error: unknown): error is RecordingApiError {
  return error instanceof RecordingApiError
}

export async function createRecordingSession(payload: RecordingSessionPayload) {
  const data = await request<{ session: CoachingSession }>(sessionPath, {
    method: 'POST',
    body: JSON.stringify(payload),
  })

  if (!data.session?.id) {
    throw new RecordingApiError('세션 생성 응답에 session.id가 없습니다.', 500)
  }

  return data.session
}

export async function sendRecordingMetrics(sessionId: string, payload: RecordingMetricPayload) {
  return request<{ appended?: number; session: CoachingSession }>(buildPath(sessionId, '/metrics'), {
    method: 'POST',
    body: JSON.stringify({
      events: [payload],
    }),
  })
}

export async function sendTranscriptChunk(sessionId: string, payload: TranscriptChunkPayload) {
  return request<{ appended?: number; session: CoachingSession }>(buildPath(sessionId, '/transcript'), {
    method: 'POST',
    body: JSON.stringify({
      entries: [payload],
    }),
  })
}

export async function completeRecordingSession(
  sessionId: string,
  payload: { endedAt: string; title: string },
) {
  const data = await request<{ session: CoachingSession }>(buildPath(sessionId, '/complete'), {
    method: 'POST',
    body: JSON.stringify(payload),
  })

  if (!data.session) {
    throw new RecordingApiError('세션 종료 응답에 session 데이터가 없습니다.', 500)
  }

  return data.session
}

export async function getCoachingSession(sessionId: string) {
  const data = await request<{ session: CoachingSession }>(buildPath(sessionId, ''), {
    method: 'GET',
  })

  if (!data.session) {
    throw new RecordingApiError('세션 조회 응답에 session 데이터가 없습니다.', 500)
  }

  return data.session
}

export async function getCoachingAnalysis(sessionId: string) {
  const data = await request<{ analysis: CoachingAnalysis }>(buildPath(sessionId, '/analysis'), {
    method: 'GET',
  })

  if (!data.analysis?.sessionId) {
    throw new RecordingApiError('분석 조회 응답에 analysis 데이터가 없습니다.', 500)
  }

  return data.analysis
}

export async function uploadSessionRecording(
  sessionId: string,
  payload: {
    blob: Blob
    durationMs?: number
    fileName?: string
    recordedAt?: string
  },
) {
  const headers: Record<string, string> = {
    'Content-Type': payload.blob.type || 'video/webm',
  }

  if (payload.fileName) {
    headers['X-File-Name'] = payload.fileName
  }

  if (typeof payload.durationMs === 'number' && Number.isFinite(payload.durationMs)) {
    headers['X-Duration-Ms'] = String(Math.max(0, Math.round(payload.durationMs)))
  }

  if (payload.recordedAt) {
    headers['X-Recorded-At'] = payload.recordedAt
  }

  const data = await uploadBinary<{ recording: SessionRecording; session: CoachingSession }>(
    buildPath(sessionId, '/recording'),
    payload.blob,
    headers,
  )

  return data
}

export async function getSessionRecording(sessionId: string) {
  const data = await request<{ recording: SessionRecording }>(buildPath(sessionId, '/recording'), {
    method: 'GET',
  })

  if (!data.recording) {
    throw new RecordingApiError('영상 메타데이터 응답에 recording 데이터가 없습니다.', 500)
  }

  return data.recording
}

export async function getRecentCoachingSessions() {
  const data = await request<{ sessions: CoachingSessionSummary[] }>(sessionPath, {
    method: 'GET',
  })

  return data.sessions ?? []
}

export async function getCoachingHistory() {
  const data = await request<{ sessions: CoachingSessionSummary[] }>(historyPath, {
    method: 'GET',
  })

  return data.sessions ?? []
}

export function buildRecordingWebSocketUrl(sessionId: string) {
  const explicitUrl = import.meta.env.VITE_RECORDING_WS_URL

  if (explicitUrl) {
    const url = new URL(explicitUrl)
    url.searchParams.set('sessionId', sessionId)
    return url.toString()
  }

  if (apiBaseUrl) {
    const baseUrl = new URL(apiBaseUrl)
    const protocol = baseUrl.protocol === 'https:' ? 'wss:' : 'ws:'
    return `${protocol}//${baseUrl.host}/ws/coaching?sessionId=${encodeURIComponent(sessionId)}`
  }

  const protocol = window.location.protocol === 'https:' ? 'wss:' : 'ws:'
  return `${protocol}//${window.location.host}/ws/coaching?sessionId=${encodeURIComponent(sessionId)}`
}
