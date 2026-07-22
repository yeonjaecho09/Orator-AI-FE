import { FilesetResolver, PoseLandmarker, type NormalizedLandmark } from '@mediapipe/tasks-vision'

export type PostureSnapshot = {
  hipCenterX: number
  hipCenterY: number
  shoulderCenterX: number
  shoulderCenterY: number
}

type PostureEstimate = {
  postureScore: number
  snapshot: PostureSnapshot
}

type PostureTracker = {
  estimate: (video: HTMLVideoElement, timestampMs: number, previousSnapshot: PostureSnapshot | null) => PostureEstimate | null
}

const wasmBaseUrl =
  import.meta.env.VITE_POSE_LANDMARKER_WASM_URL ??
  'https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.35/wasm'

const modelAssetPath =
  import.meta.env.VITE_POSE_LANDMARKER_MODEL_URL ??
  'https://storage.googleapis.com/mediapipe-models/pose_landmarker/pose_landmarker_lite/float16/1/pose_landmarker_lite.task'

let trackerPromise: Promise<PostureTracker | null> | null = null

function clamp(value: number, min: number, max: number) {
  return Math.min(max, Math.max(min, value))
}

function getLandmark(landmarks: NormalizedLandmark[], index: number) {
  return landmarks[index] ?? null
}

function averagePoint(...points: Array<NormalizedLandmark | null>) {
  const validPoints = points.filter((point): point is NormalizedLandmark => point !== null)

  if (validPoints.length === 0) {
    return null
  }

  const total = validPoints.reduce(
    (sum, point) => ({
      x: sum.x + point.x,
      y: sum.y + point.y,
      z: sum.z + point.z,
    }),
    { x: 0, y: 0, z: 0 },
  )

  return {
    x: total.x / validPoints.length,
    y: total.y / validPoints.length,
    z: total.z / validPoints.length,
  }
}

function estimatePostureScore(landmarks: NormalizedLandmark[], previousSnapshot: PostureSnapshot | null) {
  const leftShoulder = getLandmark(landmarks, 11)
  const rightShoulder = getLandmark(landmarks, 12)
  const leftHip = getLandmark(landmarks, 23)
  const rightHip = getLandmark(landmarks, 24)
  const nose = getLandmark(landmarks, 0)

  if (!leftShoulder || !rightShoulder || !leftHip || !rightHip || !nose) {
    return null
  }

  const shoulderCenter = averagePoint(leftShoulder, rightShoulder)
  const hipCenter = averagePoint(leftHip, rightHip)

  if (!shoulderCenter || !hipCenter) {
    return null
  }

  const shoulderWidth = Math.max(Math.abs(rightShoulder.x - leftShoulder.x), 0.0001)
  const torsoHeight = Math.max(Math.abs(hipCenter.y - shoulderCenter.y), 0.0001)
  const shoulderTilt = Math.abs(rightShoulder.y - leftShoulder.y) / shoulderWidth
  const torsoLean = Math.abs(shoulderCenter.x - hipCenter.x) / shoulderWidth
  const headOffset = Math.abs(nose.x - shoulderCenter.x) / shoulderWidth
  const headForward = clamp((nose.y - shoulderCenter.y) / torsoHeight, -1, 1)
  const headPitch = Math.abs(headForward - 0.18)

  const currentSnapshot: PostureSnapshot = {
    hipCenterX: hipCenter.x,
    hipCenterY: hipCenter.y,
    shoulderCenterX: shoulderCenter.x,
    shoulderCenterY: shoulderCenter.y,
  }

  let motionPenalty = 0

  if (previousSnapshot) {
    motionPenalty =
      Math.abs(currentSnapshot.shoulderCenterX - previousSnapshot.shoulderCenterX) * 180 +
      Math.abs(currentSnapshot.shoulderCenterY - previousSnapshot.shoulderCenterY) * 120 +
      Math.abs(currentSnapshot.hipCenterX - previousSnapshot.hipCenterX) * 90
  }

  const postureScore = clamp(
    Math.round(100 - (shoulderTilt * 120 + torsoLean * 130 + headOffset * 90 + headPitch * 40 + motionPenalty)),
    0,
    100,
  )

  return {
    postureScore,
    snapshot: currentSnapshot,
  }
}

export async function loadPostureTracker() {
  if (!trackerPromise) {
    trackerPromise = (async () => {
      const vision = await FilesetResolver.forVisionTasks(wasmBaseUrl)
      const baseOptions = { modelAssetPath } as const
      const createOptions = {
        baseOptions: {
          ...baseOptions,
          delegate: 'GPU' as const,
        },
        minPoseDetectionConfidence: 0.55,
        minPosePresenceConfidence: 0.55,
        minTrackingConfidence: 0.55,
        numPoses: 1,
        runningMode: 'VIDEO' as const,
      }

      const poseLandmarker = await PoseLandmarker.createFromOptions(vision, createOptions).catch(() =>
        PoseLandmarker.createFromOptions(vision, {
          ...createOptions,
          baseOptions,
        }),
      )

      return {
        estimate(video: HTMLVideoElement, timestampMs: number, previousSnapshot: PostureSnapshot | null) {
          const result = poseLandmarker.detectForVideo(video, timestampMs)
          const landmarks = result.landmarks[0]

          if (!landmarks || landmarks.length === 0) {
            return null
          }

          return estimatePostureScore(landmarks, previousSnapshot)
        },
      } satisfies PostureTracker
    })().catch(() => null)
  }

  return trackerPromise
}
