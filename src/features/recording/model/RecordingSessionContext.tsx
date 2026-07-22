/* eslint-disable react-refresh/only-export-components */
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useEffectEvent,
  useMemo,
  useRef,
  useState,
  type PropsWithChildren,
  type RefObject,
} from 'react'
import {
  buildRecordingWebSocketUrl,
  completeRecordingSession,
  createRecordingSession,
  getRecordingApiBaseUrl,
  isRecordingApiError,
  sendRecordingMetrics,
  sendTranscriptChunk,
  uploadSessionRecording,
  type CoachingSession,
} from './recordingApi'
import { loadPostureTracker, type PostureSnapshot } from './postureTracker'
import { loadPreciseGazeTracker } from './preciseGazeTracker'

type RecordingMetricKey = 'volume' | 'speechRate' | 'gaze' | 'postureStability'

type RecordingMetric = {
  displayValue: string
  key: RecordingMetricKey
  label: string
  progress: number
  tone: 'blue' | 'plain' | 'bluePill' | 'grayPill'
  value: number
}

type FeedbackItem = {
  id: string
  message: string
  timeLabel: string
}

type ConnectionState = 'connecting' | 'connected' | 'error'

type StopRecordingResult =
  | { ok: true; session: CoachingSession | null }
  | { message: string; ok: false }

type RecordingSessionContextValue = {
  connectionState: ConnectionState
  errorMessage: string | null
  feedbackItems: FeedbackItem[]
  isRecording: boolean
  isVideoReady: boolean
  metrics: RecordingMetric[]
  sessionId: string | null
  startMessage: string
  stopRecording: () => Promise<StopRecordingResult>
  stream: MediaStream | null
  timerLabel: string
  transcriptPreview: string
  videoRef: RefObject<HTMLVideoElement | null>
}

type FaceDetection = {
  boundingBox: DOMRectReadOnly
}

type FaceDetectorInstance = {
  detect: (image: CanvasImageSource) => Promise<FaceDetection[]>
}

type FaceDetectorConstructor = new () => FaceDetectorInstance

type SpeechRecognitionAlternative = {
  transcript: string
}

type SpeechRecognitionResultLike = {
  0: SpeechRecognitionAlternative
  isFinal: boolean
  length: number
}

type SpeechRecognitionEventLike = Event & {
  resultIndex: number
  results: ArrayLike<SpeechRecognitionResultLike>
}

type SpeechRecognitionErrorEventLike = Event & {
  error?: string
}

type SpeechRecognitionInstance = EventTarget & {
  continuous: boolean
  interimResults: boolean
  lang: string
  onend: (() => void) | null
  onerror: ((event: SpeechRecognitionErrorEventLike) => void) | null
  onresult: ((event: SpeechRecognitionEventLike) => void) | null
  start: () => void
  stop: () => void
}

type SpeechRecognitionConstructor = new () => SpeechRecognitionInstance

type MediaRecorderOptions = {
  mimeType?: string
}

type MediaRecorderErrorEventLike = Event & {
  error?: {
    message?: string
  }
}

type MediaRecorderInstance = EventTarget & {
  mimeType: string
  ondataavailable: ((event: BlobEvent) => void) | null
  onerror: ((event: MediaRecorderErrorEventLike) => void) | null
  onstop: (() => void) | null
  start: (timeslice?: number) => void
  state: 'inactive' | 'paused' | 'recording'
  stop: () => void
}

type MediaRecorderConstructor = {
  isTypeSupported?: (mimeType: string) => boolean
  new (stream: MediaStream, options?: MediaRecorderOptions): MediaRecorderInstance
}

type MetricState = {
  gaze: number
  postureStability: number
  speechRate: number
  volume: number
}

type TranscriptSample = {
  timestamp: number
  unitCount: number
}

type SpeechActivitySample = {
  activeMs: number
  timestamp: number
}

type WsEnvelope =
  | {
      data?: {
        connection?: string
        sessionId?: string
      }
      event: 'session.ready'
      sentAt?: string
    }
  | {
      data?: {
        latestMetrics?: {
          confidence?: number
          gaze?: number
          postureStability?: number
          speechRate?: number
          timestamp?: string
          volume?: number
        }
        liveTips?: string[]
        sessionId?: string
        summary?: {
          confidence?: number
          gaze?: number
          postureStability?: number
          speechRate?: number
          volume?: number
        }
      }
      event: 'metrics.summary'
      sentAt?: string
    }
  | {
      data?: {
        preview?: Array<{
          text?: string
        }>
        sessionId?: string
        transcriptCount?: number
      }
      event: 'transcript.updated'
      sentAt?: string
    }
  | {
      data?: {
        report?: CoachingSession['report']
        sessionId?: string
      }
      event: 'report.ready'
      sentAt?: string
    }

declare global {
  interface Window {
    FaceDetector?: FaceDetectorConstructor
    MediaRecorder?: MediaRecorderConstructor
    SpeechRecognition?: SpeechRecognitionConstructor
    webkitSpeechRecognition?: SpeechRecognitionConstructor
  }
}

const RecordingSessionContext = createContext<RecordingSessionContextValue | null>(null)

const initialMetrics: RecordingMetric[] = [
  {
    key: 'volume',
    label: '목소리 크기',
    value: 0,
    displayValue: '대기 중',
    tone: 'plain',
    progress: 0,
  },
  {
    key: 'speechRate',
    label: '말하기 속도',
    value: 0,
    displayValue: '대기 중',
    tone: 'plain',
    progress: 0,
  },
  {
    key: 'gaze',
    label: '시선 처리',
    value: 50,
    displayValue: '측정 중',
    tone: 'grayPill',
    progress: 50,
  },
  {
    key: 'postureStability',
    label: '비언어적 표현',
    value: 50,
    displayValue: '측정 중',
    tone: 'grayPill',
    progress: 50,
  },
]

const initialMetricState: MetricState = {
  volume: 0,
  speechRate: 0,
  gaze: 50,
  postureStability: 50,
}

function clamp(value: number, min: number, max: number) {
  return Math.min(max, Math.max(min, value))
}

function countTranscriptUnits(text: string) {
  const trimmed = text.trim()

  if (!trimmed) {
    return 0
  }

  const wordCount = trimmed.split(/\s+/).filter(Boolean).length
  const compactLength = trimmed.replace(/\s+/g, '').length
  return Math.max(wordCount, Math.round(compactLength / 2.5))
}

function convertRmsToDbfs(rms: number) {
  if (!Number.isFinite(rms) || rms <= 0.00001) {
    return -100
  }

  return 20 * Math.log10(rms)
}

function convertDbfsToVolumeScore(dbfs: number) {
  const minDbfs = -45
  const targetDbfs = -18
  const maxDbfs = -6

  if (dbfs <= minDbfs) {
    return 0
  }

  if (dbfs >= maxDbfs) {
    return 100
  }

  if (dbfs <= targetDbfs) {
    return clamp(Math.round(((dbfs - minDbfs) / (targetDbfs - minDbfs)) * 70), 0, 70)
  }

  return clamp(Math.round(70 + ((dbfs - targetDbfs) / (maxDbfs - targetDbfs)) * 30), 70, 100)
}

function calculateSpeechRateFromActivity(
  transcriptSamples: TranscriptSample[],
  activitySamples: SpeechActivitySample[],
  now: number,
) {
  const recentTranscripts = transcriptSamples.filter((entry) => now - entry.timestamp <= 12000)
  const recentActivity = activitySamples.filter((entry) => now - entry.timestamp <= 12000)
  const totalUnits = recentTranscripts.reduce((sum, entry) => sum + entry.unitCount, 0)
  const voicedMs = recentActivity.reduce((sum, entry) => sum + entry.activeMs, 0)

  if (totalUnits <= 0 || voicedMs < 1200) {
    return 0
  }

  return clamp(Math.round((totalUnits * 60000) / voicedMs), 0, 220)
}

function estimateFrameCenteredGaze(frameData: Uint8ClampedArray, width: number, height: number) {
  if (width < 3 || height < 3) {
    return null
  }

  let weightedX = 0
  let weightedY = 0
  let totalWeight = 0

  for (let y = 0; y < height - 1; y += 1) {
    for (let x = 0; x < width - 1; x += 1) {
      const pixelIndex = (y * width + x) * 4
      const rightIndex = pixelIndex + 4
      const downIndex = pixelIndex + width * 4
      const luminance =
        frameData[pixelIndex] * 0.299 + frameData[pixelIndex + 1] * 0.587 + frameData[pixelIndex + 2] * 0.114
      const rightLuminance =
        frameData[rightIndex] * 0.299 + frameData[rightIndex + 1] * 0.587 + frameData[rightIndex + 2] * 0.114
      const downLuminance =
        frameData[downIndex] * 0.299 + frameData[downIndex + 1] * 0.587 + frameData[downIndex + 2] * 0.114

      const contrastWeight = Math.max(0, Math.abs(luminance - rightLuminance) + Math.abs(luminance - downLuminance) - 12)

      if (contrastWeight <= 0) {
        continue
      }

      weightedX += x * contrastWeight
      weightedY += y * contrastWeight
      totalWeight += contrastWeight
    }
  }

  if (totalWeight < width * height * 0.8) {
    return null
  }

  const centerX = weightedX / totalWeight
  const centerY = weightedY / totalWeight
  const distanceX = Math.abs(centerX - width / 2) / (width / 2)
  const distanceY = Math.abs(centerY - height / 2) / (height / 2)

  return clamp(Math.round(92 - (distanceX * 58 + distanceY * 42)), 28, 95)
}

function formatTimer(totalSeconds: number) {
  const minutes = Math.floor(totalSeconds / 60)
  const seconds = totalSeconds % 60
  return `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`
}

function formatRelativeTime(timestamp: number, now = Date.now()) {
  const seconds = Math.max(0, Math.round((now - timestamp) / 1000))
  return seconds < 5 ? '방금 전' : `${seconds}초 전`
}

function describeVolume(volume: number) {
  if (volume < 35) {
    return { displayValue: '작음', tone: 'plain' as const }
  }

  if (volume < 72) {
    return { displayValue: '적정', tone: 'blue' as const }
  }

  return { displayValue: '큼', tone: 'blue' as const }
}

function describeSpeechRate(speechRate: number) {
  if (!speechRate) {
    return { displayValue: '대기 중', tone: 'plain' as const }
  }

  if (speechRate < 105) {
    return { displayValue: `${Math.round(speechRate)} wpm`, tone: 'grayPill' as const }
  }

  if (speechRate <= 145) {
    return { displayValue: `${Math.round(speechRate)} wpm`, tone: 'blue' as const }
  }

  return { displayValue: `${Math.round(speechRate)} wpm`, tone: 'plain' as const }
}

function describeQualitativeScore(score: number) {
  if (score >= 75) {
    return { displayValue: '우수', tone: 'bluePill' as const }
  }

  if (score >= 45) {
    return { displayValue: '안정적', tone: 'grayPill' as const }
  }

  return { displayValue: '보완 필요', tone: 'grayPill' as const }
}

function estimateConfidence(state: MetricState) {
  const centerWeightedScore =
    state.volume * 0.2 + state.speechRate * 0.2 + state.gaze * 0.3 + state.postureStability * 0.3
  return Number((clamp(centerWeightedScore / 100, 0, 1)).toFixed(2))
}

function buildFeedback(metrics: MetricState, transcriptPreview: string, liveTips: string[]) {
  if (liveTips.length > 0) {
    const now = Date.now()
    return liveTips.slice(0, 4).map((tip, index) => ({
      id: `tip-${index}`,
      message: tip,
      timeLabel: formatRelativeTime(now - index * 4000, now),
    }))
  }

  const now = Date.now()
  const items: FeedbackItem[] = []

  if (metrics.speechRate > 0) {
    items.push({
      id: 'speech-rate',
      message:
        metrics.speechRate < 105
          ? `말하기 속도가 ${Math.round(metrics.speechRate)} wpm으로 조금 빠릅니다. 문장 끝마다 반 박자 쉬어 보세요.`
          : `말하기 속도가 ${Math.round(metrics.speechRate)} wpm으로 안정적입니다. 지금 리듬을 유지해 보세요.`,
      timeLabel: '방금 전',
    })
  }

  items.push({
    id: 'volume',
    message:
      metrics.volume < 35
        ? '목소리 크기가 작게 잡히고 있습니다. 마이크와의 거리와 발성 강도를 한 번 확인해 보세요.'
        : metrics.volume >= 72
          ? '목소리 에너지가 충분합니다. 핵심 문장에서만 강세를 살리면 더 안정적으로 들립니다.'
          : '목소리 크기가 적정 범위입니다. 현재 톤을 유지해도 좋습니다.',
    timeLabel: '방금 전',
  })

  items.push({
    id: 'gaze',
    message:
      metrics.gaze >= 70
        ? '시선이 카메라 중심에 잘 유지되고 있습니다. 지금 안정감을 계속 가져가 보세요.'
        : '시선이 자주 벗어나는 편입니다. 카메라 렌즈 근처에 키워드를 붙여두면 도움이 됩니다.',
    timeLabel: '방금 전',
  })

  items.push({
      id: 'posture-stability',
      message:
      metrics.postureStability >= 60
        ? '비언어적 표현이 자연스럽게 감지되고 있습니다. 중요한 지점에서만 조금 더 크게 써도 좋습니다.'
        : '표정과 움직임 변화가 적게 감지됩니다. 문장 전환 지점에서 고개 끄덕임이나 손동작을 시도해 보세요.',
    timeLabel: '방금 전',
  })

  if (transcriptPreview.trim()) {
    items.unshift({
      id: 'transcript',
      message: `최근 인식 문장: "${transcriptPreview.slice(0, 72)}${transcriptPreview.length > 72 ? '…' : ''}"`,
      timeLabel: '방금 전',
    })
  }

  return items.slice(0, 4).map((item, index) => ({
    ...item,
    id: `${item.id}-${index}`,
    timeLabel: formatRelativeTime(now - index * 4000, now),
  }))
}

void buildFeedback

function buildFeedbackClean(metrics: MetricState, transcriptPreview: string, liveTips: string[]) {
  if (liveTips.length > 0) {
    const now = Date.now()
    return liveTips.slice(0, 4).map((tip, index) => ({
      id: `tip-${index}`,
      message: tip,
      timeLabel: formatRelativeTime(now - index * 4000, now),
    }))
  }

  const now = Date.now()
  const items: FeedbackItem[] = []

  if (metrics.speechRate > 0) {
    items.push({
      id: 'speech-rate',
      message:
        metrics.speechRate < 105
          ? `말하기 속도가 ${Math.round(metrics.speechRate)} wpm으로 다소 느립니다. 핵심 문장만 조금 더 리듬 있게 이어 보세요.`
          : metrics.speechRate > 145
            ? `말하기 속도가 ${Math.round(metrics.speechRate)} wpm으로 조금 빠릅니다. 문장 끝마다 반 박자 쉬어 보세요.`
            : `말하기 속도가 ${Math.round(metrics.speechRate)} wpm으로 안정적입니다. 지금 리듬을 유지해 보세요.`,
      timeLabel: '방금 전',
    })
  }

  items.push({
    id: 'volume',
    message:
      metrics.volume < 35
        ? '목소리 크기가 조금 작습니다. 마이크와의 거리와 발성 강도를 함께 확인해 보세요.'
        : metrics.volume >= 72
          ? '목소리 에너지가 충분합니다. 전달이 중요한 문장에서만 강세를 주면 더 안정적으로 들립니다.'
          : '목소리 크기가 적정 범위입니다. 지금 톤을 유지해도 좋습니다.',
    timeLabel: '방금 전',
  })

  items.push({
    id: 'gaze',
    message:
      metrics.gaze >= 70
        ? '시선이 청중과 카메라 방향에 잘 머물고 있습니다. 지금의 안정감을 계속 유지해 보세요.'
        : '시선이 자주 벗어나는 편입니다. 문장 시작마다 정면을 다시 확인해 보세요.',
    timeLabel: '방금 전',
  })

  items.push({
    id: 'posture-stability',
    message:
      metrics.postureStability >= 60
        ? '비언어 표현이 자연스럽게 감지되고 있습니다. 중요한 포인트에서만 조금 더 강조해도 좋습니다.'
        : '움직임 변화가 적게 감지됩니다. 전환 문장이나 강조 구간에서 작은 제스처를 더해 보세요.',
    timeLabel: '방금 전',
  })

  if (transcriptPreview.trim()) {
    items.unshift({
      id: 'transcript',
      message: `최근 인식 문장: "${transcriptPreview.slice(0, 72)}${transcriptPreview.length > 72 ? '…' : ''}"`,
      timeLabel: '방금 전',
    })
  }

  return items.slice(0, 4).map((item, index) => ({
    ...item,
    id: `${item.id}-${index}`,
    timeLabel: formatRelativeTime(now - index * 4000, now),
  }))
}

void buildFeedbackClean

function buildCoachingFeedback(metrics: MetricState, liveTips: string[]) {
  if (liveTips.length > 0) {
    const now = Date.now()
    return liveTips.slice(0, 4).map((tip, index) => ({
      id: `tip-${index}`,
      message: tip,
      timeLabel: formatRelativeTime(now - index * 4000, now),
    }))
  }

  const now = Date.now()
  const items: FeedbackItem[] = []

  if (metrics.speechRate > 0) {
    items.push({
      id: 'speech-rate',
      message:
        metrics.speechRate < 105
          ? `말하기 속도가 ${Math.round(metrics.speechRate)} wpm으로 다소 느립니다. 핵심 문장만 조금 더 리듬 있게 이어 보세요.`
          : metrics.speechRate > 145
            ? `말하기 속도가 ${Math.round(metrics.speechRate)} wpm으로 조금 빠릅니다. 문장 끝마다 반 박자 쉬어 보세요.`
            : `말하기 속도가 ${Math.round(metrics.speechRate)} wpm으로 안정적입니다. 지금 리듬을 유지해 보세요.`,
      timeLabel: '방금 전',
    })
  }

  items.push({
    id: 'volume',
    message:
      metrics.volume < 35
        ? '목소리 크기가 조금 작습니다. 마이크와의 거리와 발성 강도를 함께 확인해 보세요.'
        : metrics.volume >= 72
          ? '목소리 에너지가 충분합니다. 전달이 중요한 문장에서만 강세를 주면 더 안정적으로 들립니다.'
          : '목소리 크기가 적정 범위입니다. 지금 톤을 유지해도 좋습니다.',
    timeLabel: '방금 전',
  })

  items.push({
    id: 'gaze',
    message:
      metrics.gaze >= 70
        ? '시선이 청중과 카메라 방향에 잘 머물고 있습니다. 지금의 안정감을 계속 유지해 보세요.'
        : '시선이 자주 벗어나는 편입니다. 문장 시작마다 정면을 다시 확인해 보세요.',
    timeLabel: '방금 전',
  })

  items.push({
    id: 'posture',
    message:
      metrics.postureStability >= 75
        ? '어깨와 상체 정렬이 안정적입니다. 지금 자세를 유지하면 전달력이 더 좋아집니다.'
        : metrics.postureStability >= 50
          ? '자세는 대체로 안정적입니다. 어깨를 조금 더 펴고 몸 중심을 정면에 두면 더 좋습니다.'
          : '자세가 다소 흐트러집니다. 어깨 수평과 상체 중심을 다시 맞춰 보세요.',
    timeLabel: '방금 전',
  })

  return items.slice(0, 4).map((item, index) => ({
    ...item,
    id: `${item.id}-${index}`,
    timeLabel: formatRelativeTime(now - index * 4000, now),
  }))
}

function createMetrics(state: MetricState): RecordingMetric[] {
  const volume = describeVolume(state.volume)
  const speechRate = describeSpeechRate(state.speechRate)
  const gaze = describeQualitativeScore(state.gaze)
  const postureStability = describeQualitativeScore(state.postureStability)

  return [
    {
      key: 'volume',
      label: '목소리 크기',
      value: state.volume,
      displayValue: volume.displayValue,
      tone: volume.tone,
      progress: clamp(state.volume, 0, 100),
    },
    {
      key: 'speechRate',
      label: '말하기 속도',
      value: state.speechRate,
      displayValue: speechRate.displayValue,
      tone: speechRate.tone,
      progress: clamp((state.speechRate / 180) * 100, 0, 100),
    },
    {
      key: 'gaze',
      label: '시선 처리',
      value: state.gaze,
      displayValue: gaze.displayValue,
      tone: gaze.tone,
      progress: clamp(state.gaze, 0, 100),
    },
    {
      key: 'postureStability',
      label: '비언어적 표현',
      value: state.postureStability,
      displayValue: postureStability.displayValue,
      tone: postureStability.tone,
      progress: clamp(state.postureStability, 0, 100),
    },
  ]
}

function buildSessionTitle() {
  const now = new Date()
  const date = now.toLocaleDateString('ko-KR')
  const time = now.toLocaleTimeString('ko-KR', { hour: '2-digit', minute: '2-digit' })
  return `${date} ${time} 코칭 세션`
}

function createRecordingFileName(recordedAt: string, mimeType: string) {
  const extension =
    mimeType === 'video/mp4'
      ? 'mp4'
      : mimeType === 'video/quicktime'
        ? 'mov'
        : 'webm'

  return `orator-recording-${recordedAt.replace(/[:.]/g, '-')}.${extension}`
}

function stopMediaRecorder(recorder: MediaRecorderInstance | null, chunks: Blob[]) {
  if (!recorder || recorder.state === 'inactive') {
    return Promise.resolve<Blob | null>(null)
  }

  return new Promise<Blob | null>((resolve) => {
    let isResolved = false

    const finish = (blob: Blob | null) => {
      if (isResolved) {
        return
      }

      isResolved = true
      resolve(blob)
    }

    recorder.onstop = () => {
      const mimeType = recorder.mimeType || chunks[0]?.type || 'video/webm'
      finish(chunks.length > 0 ? new Blob(chunks, { type: mimeType }) : null)
    }

    recorder.onerror = () => {
      finish(null)
    }

    try {
      recorder.stop()
    } catch {
      finish(null)
    }
  })
}

export function RecordingSessionProvider({ children }: PropsWithChildren) {
  const videoRef = useRef<HTMLVideoElement | null>(null)
  const sessionIdRef = useRef<string | null>(null)
  const sessionTitleRef = useRef(buildSessionTitle())
  const isRecordingRef = useRef(true)
  const metricsRef = useRef<MetricState>(initialMetricState)
  const speechHistoryRef = useRef<Array<{ timestamp: number; wordCount: number }>>([])
  const speechActivityRef = useRef<SpeechActivitySample[]>([])
  const transcriptSamplesRef = useRef<TranscriptSample[]>([])
  const transcriptBufferRef = useRef('')
  const transcriptTimestampRef = useRef(0)
  const lastSpeechActivityTimestampRef = useRef(0)
  const lastFaceSnapshotRef = useRef<{ area: number; centerX: number; centerY: number } | null>(null)
  const lastPostureSnapshotRef = useRef<PostureSnapshot | null>(null)
  const lastFrameSignatureRef = useRef<Float32Array | null>(null)
  const mediaStreamRef = useRef<MediaStream | null>(null)
  const mediaRecorderRef = useRef<MediaRecorderInstance | null>(null)
  const recordingChunksRef = useRef<Blob[]>([])
  const recordingStartedAtRef = useRef<number | null>(null)
  const recognitionRef = useRef<SpeechRecognitionInstance | null>(null)
  const websocketRef = useRef<WebSocket | null>(null)
  const audioContextRef = useRef<AudioContext | null>(null)
  const liveTipsRef = useRef<string[]>([])

  const [stream, setStream] = useState<MediaStream | null>(null)
  const [timerSeconds, setTimerSeconds] = useState(0)
  const [sessionId, setSessionId] = useState<string | null>(null)
  const [connectionState, setConnectionState] = useState<ConnectionState>('connecting')
  const [errorMessage, setErrorMessage] = useState<string | null>(null)
  const [transcriptPreview, setTranscriptPreview] = useState('')
  const [feedbackItems, setFeedbackItems] = useState<FeedbackItem[]>([])
  const [metricsState, setMetricsState] = useState<MetricState>(initialMetricState)
  const [isRecording, setIsRecording] = useState(true)
  const [isVideoReady, setIsVideoReady] = useState(false)
  const [sessionReport, setSessionReport] = useState<CoachingSession['report'] | null>(null)
  const [liveTips, setLiveTips] = useState<string[]>([])

  const updateMetricsState = useEffectEvent((partial: Partial<MetricState>) => {
    setMetricsState((current) => {
      const next = { ...current, ...partial }
      metricsRef.current = next
      setFeedbackItems(buildCoachingFeedback(next, liveTipsRef.current))
      return next
    })
  })

  const explainError = useEffectEvent((error: unknown, fallback: string) => {
    if (isRecordingApiError(error)) {
      setErrorMessage(error.message)
      if (error.status === 401 || error.status === 404) {
        setIsRecording(false)
        isRecordingRef.current = false
      }
      return
    }

    setErrorMessage(fallback)
  })

  const sendMetricSnapshot = useEffectEvent(async (snapshot: MetricState) => {
    if (!sessionIdRef.current) {
      return
    }

    try {
      await sendRecordingMetrics(sessionIdRef.current, {
        timestamp: new Date().toISOString(),
        volume: clamp(Math.round(snapshot.volume), 0, 100),
        speechRate: clamp(Math.round(snapshot.speechRate), 0, 100),
        gaze: clamp(Math.round(snapshot.gaze), 0, 100),
        postureStability: clamp(Math.round(snapshot.postureStability), 0, 100),
        confidence: estimateConfidence(snapshot),
        source: 'client',
        notes: '',
      })
    } catch (error) {
      explainError(error, '실시간 메트릭 전송에 실패했습니다.')
      setConnectionState('error')
    }
  })

  const sendTranscript = useEffectEvent(async (text: string, confidence = 0.85) => {
    if (!sessionIdRef.current || !text.trim()) {
      return
    }

    const now = Date.now()
    const durationMs =
      transcriptTimestampRef.current > 0
        ? Math.max(600, now - transcriptTimestampRef.current)
        : 1200
    transcriptTimestampRef.current = now

    try {
      await sendTranscriptChunk(sessionIdRef.current, {
        text,
        timestamp: new Date(now).toISOString(),
        durationMs,
        confidence,
        source: 'client',
      })
    } catch (error) {
      explainError(error, '전사 조각 업로드에 실패했습니다.')
      setConnectionState('error')
    }
  })

  useEffect(() => {
    liveTipsRef.current = liveTips
  }, [liveTips])

  useEffect(() => {
    metricsRef.current = metricsState
  }, [metricsState])

  useEffect(() => {
    if (!stream || !videoRef.current) {
      return
    }

    const videoElement = videoRef.current
    let readinessTimeoutId = 0

    setIsVideoReady(false)
    videoElement.srcObject = stream
    videoElement.muted = true
    videoElement.playsInline = true
    videoElement.autoplay = true

    const markReady = () => {
      setIsVideoReady(true)
    }

    const markPreviewUnavailable = () => {
      setIsVideoReady(false)
      setErrorMessage((current) =>
        current ?? '카메라 권한은 허용됐지만 미리보기 영상을 불러오지 못했습니다. 새로고침 후 다시 시도해 주세요.',
      )
    }

    videoElement.addEventListener('loadeddata', markReady)
    videoElement.addEventListener('canplay', markReady)
    videoElement.addEventListener('playing', markReady)

    void videoElement.play().catch(() => {
      markPreviewUnavailable()
    })

    readinessTimeoutId = window.setTimeout(() => {
      if (videoElement.videoWidth === 0 || videoElement.videoHeight === 0) {
        markPreviewUnavailable()
      }
    }, 2500)

    return () => {
      window.clearTimeout(readinessTimeoutId)
      videoElement.removeEventListener('loadeddata', markReady)
      videoElement.removeEventListener('canplay', markReady)
      videoElement.removeEventListener('playing', markReady)

      if (videoElement.srcObject === stream) {
        videoElement.srcObject = null
      }
    }
  }, [stream])

  useEffect(() => {
    isRecordingRef.current = isRecording
  }, [isRecording])

  useEffect(() => {
    setFeedbackItems(buildCoachingFeedback(metricsRef.current, liveTips))
  }, [liveTips, transcriptPreview])

  useEffect(() => {
    if (!isRecording) {
      return
    }

    const timer = window.setInterval(() => {
      setTimerSeconds((current) => current + 1)
    }, 1000)

    return () => window.clearInterval(timer)
  }, [isRecording])

  useEffect(() => {
    let cancelled = false
    let volumeFrameId = 0
    let metricIntervalId = 0
    let videoAnalysisIntervalId = 0
    let postureTracker: Awaited<ReturnType<typeof loadPostureTracker>> = null
    let preciseGazeTracker: Awaited<ReturnType<typeof loadPreciseGazeTracker>> = null
    const canvas = document.createElement('canvas')
    const canvasContext = canvas.getContext('2d', { willReadFrequently: true })

    async function initializeSession() {
      try {
        const session = await createRecordingSession({
          title: sessionTitleRef.current,
          captureMode: 'camera',
          locale: 'ko-KR',
          notes: '',
        })

        if (cancelled) {
          return
        }

        sessionIdRef.current = session.id
        setSessionId(session.id)
        setConnectionState('connected')
        setSessionReport(session.report ?? null)
      } catch (error) {
        if (cancelled) {
          return
        }

        setConnectionState('error')
        explainError(error, '코칭 세션을 시작하지 못했습니다.')
      }
    }

    async function initializeMedia() {
      if (!navigator.mediaDevices?.getUserMedia) {
        setErrorMessage('이 브라우저에서는 카메라와 마이크 입력을 지원하지 않습니다.')
        setIsRecording(false)
        return
      }

      try {
        const activeStream = await navigator.mediaDevices.getUserMedia({
          audio: {
            echoCancellation: true,
            noiseSuppression: true,
          },
          video: {
            facingMode: 'user',
            width: { ideal: 1280 },
            height: { ideal: 720 },
          },
        })

        if (cancelled) {
          activeStream.getTracks().forEach((track) => track.stop())
          return
        }

        mediaStreamRef.current = activeStream
        setStream(activeStream)

        const MediaRecorderCtor = window.MediaRecorder

        if (MediaRecorderCtor) {
          const mimeTypeCandidates = ['video/webm;codecs=vp9,opus', 'video/webm;codecs=vp8,opus', 'video/webm']
          const supportedMimeType =
            mimeTypeCandidates.find((candidate) => MediaRecorderCtor.isTypeSupported?.(candidate) ?? true) ??
            'video/webm'

          try {
            const recorder = new MediaRecorderCtor(activeStream, { mimeType: supportedMimeType })
            recordingChunksRef.current = []
            mediaRecorderRef.current = recorder
            recordingStartedAtRef.current = Date.now()

            recorder.ondataavailable = (event) => {
              if (event.data.size > 0) {
                recordingChunksRef.current.push(event.data)
              }
            }

            recorder.onerror = () => {
              setErrorMessage((current) => current ?? '녹화 파일 저장 중 오류가 발생했습니다.')
            }

            recorder.start(1000)
          } catch {
            setErrorMessage((current) => current ?? '브라우저에서 녹화 파일 저장을 시작하지 못했습니다.')
          }
        } else {
          setErrorMessage((current) => current ?? '이 브라우저는 녹화 파일 저장을 지원하지 않습니다.')
        }

        const audioContext = new AudioContext()
        audioContextRef.current = audioContext
        const analyser = audioContext.createAnalyser()
        analyser.fftSize = 2048
        audioContext.createMediaStreamSource(activeStream).connect(analyser)
        const samples = new Float32Array(analyser.fftSize)

        const analyzeVolume = () => {
          analyser.getFloatTimeDomainData(samples)
          let sum = 0
          for (const sample of samples) {
            sum += sample * sample
          }

          const now = Date.now()
          const rms = Math.sqrt(sum / samples.length)
          const dbfs = convertRmsToDbfs(rms)
          const normalizedVolume = convertDbfsToVolumeScore(dbfs)
          const previousActivityTimestamp = lastSpeechActivityTimestampRef.current || now
          const elapsedMs = clamp(now - previousActivityTimestamp, 0, 400)
          const isSpeaking = dbfs >= -38 && normalizedVolume >= 12

          lastSpeechActivityTimestampRef.current = now
          speechActivityRef.current.push({
            timestamp: now,
            activeMs: isSpeaking ? elapsedMs : 0,
          })
          speechActivityRef.current = speechActivityRef.current.filter((entry) => now - entry.timestamp <= 12000)

          if (transcriptSamplesRef.current.length > 0) {
            const nextSpeechRate = calculateSpeechRateFromActivity(
              transcriptSamplesRef.current,
              speechActivityRef.current,
              now,
            )

            if (nextSpeechRate > 0 || now - transcriptSamplesRef.current.at(-1)!.timestamp > 1800) {
              updateMetricsState({ speechRate: nextSpeechRate })
            }
          }

          updateMetricsState({ volume: normalizedVolume })
          volumeFrameId = window.requestAnimationFrame(analyzeVolume)
        }

        volumeFrameId = window.requestAnimationFrame(analyzeVolume)

        const SpeechRecognitionCtor = window.SpeechRecognition ?? window.webkitSpeechRecognition

        if (SpeechRecognitionCtor) {
          const recognition = new SpeechRecognitionCtor()
          recognition.continuous = true
          recognition.interimResults = true
          recognition.lang = 'ko-KR'

          recognition.onresult = (event) => {
            let interimTranscript = ''

            for (let index = event.resultIndex; index < event.results.length; index += 1) {
              const result = event.results[index]
              const transcript = result[0]?.transcript?.trim()

              if (!transcript) {
                continue
              }

              const sampleTimestamp = Date.now()
              const unitCount = countTranscriptUnits(transcript)

              if (unitCount > 0) {
                transcriptSamplesRef.current.push({
                  timestamp: sampleTimestamp,
                  unitCount,
                })
                transcriptSamplesRef.current = transcriptSamplesRef.current.filter(
                  (entry) => sampleTimestamp - entry.timestamp <= 12000,
                )

                const speechRate = calculateSpeechRateFromActivity(
                  transcriptSamplesRef.current,
                  speechActivityRef.current,
                  sampleTimestamp,
                )
                updateMetricsState({ speechRate })
              }

              if (result.isFinal) {
                const timestamp = Date.now()
                const wordCount = transcript.split(/\s+/).filter(Boolean).length
                speechHistoryRef.current.push({ wordCount, timestamp })
                speechHistoryRef.current = speechHistoryRef.current.filter(
                  (entry) => timestamp - entry.timestamp <= 30000,
                )

                const fallbackWordsPerMinute = clamp(
                  Math.round(speechHistoryRef.current.reduce((sum, entry) => sum + entry.wordCount, 0) * 2),
                  0,
                  220,
                )
                transcriptBufferRef.current = transcript
                setTranscriptPreview(transcript)
                updateMetricsState({
                  speechRate:
                    calculateSpeechRateFromActivity(transcriptSamplesRef.current, speechActivityRef.current, timestamp) ||
                    fallbackWordsPerMinute,
                })
                void sendTranscript(transcript, 0.91)
              } else {
                interimTranscript = transcript
              }
            }

            if (interimTranscript) {
              transcriptBufferRef.current = interimTranscript
              setTranscriptPreview(interimTranscript)
            }
          }

          recognition.onerror = (event) => {
            if (event.error === 'not-allowed' || event.error === 'service-not-allowed') {
              setErrorMessage('브라우저 음성 인식 권한이 없어 말하기 속도 분석을 계속할 수 없습니다.')
              return
            }

            setErrorMessage((current) => current ?? '브라우저 음성 인식이 일시적으로 불안정합니다.')
          }

          recognition.onend = () => {
            if (cancelled || !isRecordingRef.current) {
              return
            }

            try {
              recognition.start()
            } catch {
              // Ignore repeated restart timing issues in browser implementations.
            }
          }

          recognitionRef.current = recognition
          recognition.start()
        } else {
          setErrorMessage((current) => current ?? '이 브라우저는 실시간 음성 인식을 지원하지 않습니다.')
        }

        void loadPostureTracker().then((tracker) => {
          if (!cancelled) {
            postureTracker = tracker
          }
        })

        void loadPreciseGazeTracker().then((tracker) => {
          if (!cancelled) {
            preciseGazeTracker = tracker
          }
        })

        const FaceDetectorCtor = window.FaceDetector
        const faceDetector = FaceDetectorCtor ? new FaceDetectorCtor() : null

        videoAnalysisIntervalId = window.setInterval(async () => {
          if (!videoRef.current || !canvasContext) {
            return
          }

          const { videoHeight, videoWidth } = videoRef.current
          if (!videoWidth || !videoHeight) {
            return
          }

          canvas.width = videoWidth
          canvas.height = videoHeight
          canvasContext.drawImage(videoRef.current, 0, 0, videoWidth, videoHeight)

          const postureEstimate = postureTracker?.estimate(
            videoRef.current,
            performance.now(),
            lastPostureSnapshotRef.current,
          )

          if (postureEstimate) {
            lastPostureSnapshotRef.current = postureEstimate.snapshot
          }

          if (preciseGazeTracker) {
            try {
              const estimate = preciseGazeTracker.estimate(videoRef.current, performance.now(), lastFaceSnapshotRef.current)

              if (estimate) {
                lastFaceSnapshotRef.current = estimate.snapshot
                updateMetricsState({
                  gaze: estimate.gazeScore,
                  postureStability: postureEstimate?.postureScore ?? metricsRef.current.postureStability,
                })
                return
              }
            } catch {
              preciseGazeTracker = null
            }
          }

          if (!faceDetector) {
            const sampleWidth = 64
            const sampleHeight = 36
            const signatureCanvas = document.createElement('canvas')
            signatureCanvas.width = sampleWidth
            signatureCanvas.height = sampleHeight
            const signatureContext = signatureCanvas.getContext('2d', { willReadFrequently: true })

            if (!signatureContext) {
              updateMetricsState({ gaze: 55, postureStability: postureEstimate?.postureScore ?? 45 })
              return
            }

            signatureContext.drawImage(videoRef.current, 0, 0, sampleWidth, sampleHeight)
            const frameData = signatureContext.getImageData(0, 0, sampleWidth, sampleHeight).data
            const nextSignature = new Float32Array(sampleWidth * sampleHeight)

            for (let index = 0; index < nextSignature.length; index += 1) {
              const pixelIndex = index * 4
              nextSignature[index] =
                frameData[pixelIndex] * 0.299 +
                frameData[pixelIndex + 1] * 0.587 +
                frameData[pixelIndex + 2] * 0.114
            }

            const previousSignature = lastFrameSignatureRef.current
            let postureFallbackScore = 45

            if (previousSignature) {
              let deltaSum = 0

              for (let index = 0; index < nextSignature.length; index += 1) {
                deltaSum += Math.abs(nextSignature[index] - previousSignature[index])
              }

              const averageDelta = deltaSum / nextSignature.length
              postureFallbackScore = clamp(Math.round(35 + averageDelta * 2.2), 20, 95)
            }

            const estimatedGaze = estimateFrameCenteredGaze(frameData, sampleWidth, sampleHeight) ?? 55
            lastFrameSignatureRef.current = nextSignature
            updateMetricsState({
              gaze: estimatedGaze,
              postureStability: postureEstimate?.postureScore ?? postureFallbackScore,
            })
            return
          }

          try {
            const faces = await faceDetector.detect(canvas)
            const face = faces[0]

            if (!face) {
              updateMetricsState({ gaze: 30, postureStability: postureEstimate?.postureScore ?? 35 })
              return
            }

            const centerX = face.boundingBox.x + face.boundingBox.width / 2
            const centerY = face.boundingBox.y + face.boundingBox.height / 2
            const distanceX = Math.abs(centerX - videoWidth / 2) / (videoWidth / 2)
            const distanceY = Math.abs(centerY - videoHeight / 2) / (videoHeight / 2)
            const gazeScore = clamp(Math.round(100 - (distanceX * 60 + distanceY * 40)), 0, 100)

            const area = face.boundingBox.width * face.boundingBox.height
            const previous = lastFaceSnapshotRef.current
            let postureFallbackScore = 55

            if (previous) {
              const movement =
                Math.abs(centerX - previous.centerX) / videoWidth +
                Math.abs(centerY - previous.centerY) / videoHeight
              const scaleShift = Math.abs(area - previous.area) / Math.max(area, 1)
              postureFallbackScore = clamp(Math.round(35 + (movement + scaleShift) * 180), 0, 100)
            }

            lastFaceSnapshotRef.current = { centerX, centerY, area }
            updateMetricsState({
              gaze: gazeScore,
              postureStability: postureEstimate?.postureScore ?? postureFallbackScore,
            })
          } catch {
            updateMetricsState({ gaze: 50, postureStability: postureEstimate?.postureScore ?? 50 })
          }
        }, 1200)

        metricIntervalId = window.setInterval(() => {
          void sendMetricSnapshot(metricsRef.current)
        }, 2000)
      } catch {
        setErrorMessage('카메라 또는 마이크 권한이 없어 실시간 코칭을 시작할 수 없습니다.')
        setIsRecording(false)
        isRecordingRef.current = false
      }
    }

    void initializeSession()
    void initializeMedia()

    return () => {
      cancelled = true
      if (volumeFrameId) {
        window.cancelAnimationFrame(volumeFrameId)
      }
      if (metricIntervalId) {
        window.clearInterval(metricIntervalId)
      }
      if (videoAnalysisIntervalId) {
        window.clearInterval(videoAnalysisIntervalId)
      }
      recognitionRef.current?.stop()
      if (mediaRecorderRef.current?.state === 'recording') {
        try {
          mediaRecorderRef.current.stop()
        } catch {
          // Ignore shutdown timing issues during unmount.
        }
      }
      websocketRef.current?.close()
      mediaStreamRef.current?.getTracks().forEach((track) => track.stop())
      void audioContextRef.current?.close()
    }
  }, [])

  useEffect(() => {
    if (!sessionId || connectionState !== 'connected') {
      return
    }

    const socket = new WebSocket(buildRecordingWebSocketUrl(sessionId))
    websocketRef.current = socket

    socket.onmessage = (event) => {
      try {
        const payload = JSON.parse(String(event.data)) as WsEnvelope

        if (payload.event === 'session.ready') {
          setConnectionState('connected')
          return
        }

        if (payload.event === 'metrics.summary') {
          const summary = payload.data?.summary
          const tips = payload.data?.liveTips ?? []

          if (summary) {
            updateMetricsState({
              volume: summary.volume ?? metricsRef.current.volume,
              speechRate: summary.speechRate ?? metricsRef.current.speechRate,
              gaze: summary.gaze ?? metricsRef.current.gaze,
              postureStability: summary.postureStability ?? metricsRef.current.postureStability,
            })
          }

          if (tips.length > 0) {
            setLiveTips(tips)
          }

          return
        }

        if (payload.event === 'transcript.updated') {
          const previewText = payload.data?.preview?.[0]?.text?.trim()
          if (previewText) {
            transcriptBufferRef.current = previewText
            setTranscriptPreview(previewText)
          }
          return
        }

        if (payload.event === 'report.ready') {
          setSessionReport(payload.data?.report ?? null)

          const reportTips = payload.data?.report?.liveTips ?? []
          if (reportTips.length > 0) {
            setLiveTips(reportTips)
          }
        }
      } catch {
        setErrorMessage((current) => current ?? '실시간 요약 이벤트를 해석하지 못했습니다.')
      }
    }

    socket.onerror = () => {
      setConnectionState('error')
      setErrorMessage((current) => current ?? '실시간 요약 WebSocket 연결에 실패했습니다.')
    }

    return () => {
      socket.close()
      websocketRef.current = null
    }
  }, [connectionState, sessionId])

  const stopRecording = useCallback(async (): Promise<StopRecordingResult> => {
    setIsRecording(false)
    isRecordingRef.current = false
    recognitionRef.current?.stop()
    if (!sessionIdRef.current) {
      websocketRef.current?.close()
      mediaStreamRef.current?.getTracks().forEach((track) => track.stop())
      await audioContextRef.current?.close()

      return {
        ok: false,
        message: '아직 세션이 생성되지 않아 종료 요청을 보낼 수 없습니다.',
      }
    }

    try {
      const sessionId = sessionIdRef.current
      const recordedAt = new Date().toISOString()
      const recordedBlob = await stopMediaRecorder(mediaRecorderRef.current, recordingChunksRef.current)
      mediaRecorderRef.current = null

      if (recordedBlob && recordedBlob.size > 0) {
        const startedAt = recordingStartedAtRef.current ?? Date.now()
        const durationMs = Math.max(0, Date.now() - startedAt)

        await uploadSessionRecording(sessionId, {
          blob: recordedBlob,
          durationMs,
          fileName: createRecordingFileName(recordedAt, recordedBlob.type || 'video/webm'),
          recordedAt,
        })
      }

      websocketRef.current?.close()
      mediaStreamRef.current?.getTracks().forEach((track) => track.stop())
      await audioContextRef.current?.close()

      const session = await completeRecordingSession(sessionId, {
        endedAt: new Date().toISOString(),
        title: sessionTitleRef.current,
      })

      setSessionReport(session.report ?? null)

      return {
        ok: true,
        session,
      }
    } catch (error) {
      const message = isRecordingApiError(error)
        ? error.message
        : '세션 종료 처리 중 알 수 없는 오류가 발생했습니다.'

      setConnectionState('error')
      setErrorMessage(message)

      return {
        ok: false,
        message,
      }
    }
  }, [])

  const metrics = useMemo(() => createMetrics(metricsState), [metricsState])

  const value = useMemo<RecordingSessionContextValue>(
    () => ({
      connectionState,
      errorMessage,
      feedbackItems:
        feedbackItems.length > 0
          ? feedbackItems
          : buildCoachingFeedback(metricsState, sessionReport?.liveTips ?? liveTips),
      isRecording,
      isVideoReady,
      metrics: metrics.length > 0 ? metrics : initialMetrics,
      sessionId,
      startMessage: `백엔드 API ${getRecordingApiBaseUrl()} 기준으로 실시간 메트릭과 전사를 전송합니다.`,
      stopRecording,
      stream,
      timerLabel: formatTimer(timerSeconds),
      transcriptPreview,
      videoRef,
    }),
    [
      connectionState,
      errorMessage,
      feedbackItems,
      isRecording,
      isVideoReady,
      liveTips,
      metrics,
      metricsState,
      sessionId,
      sessionReport,
      stopRecording,
      stream,
      timerSeconds,
      transcriptPreview,
    ],
  )

  return <RecordingSessionContext.Provider value={value}>{children}</RecordingSessionContext.Provider>
}

export function useRecordingSession() {
  const context = useContext(RecordingSessionContext)

  if (!context) {
    throw new Error('useRecordingSession must be used within RecordingSessionProvider')
  }

  return context
}
