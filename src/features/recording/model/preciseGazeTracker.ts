import {
  FaceLandmarker,
  FilesetResolver,
  type Category,
  type FaceLandmarkerResult,
  type NormalizedLandmark,
} from '@mediapipe/tasks-vision'

type FaceSnapshot = {
  area: number
  centerX: number
  centerY: number
}

type PreciseGazeEstimate = {
  gazeScore: number
  postureStabilityScore: number
  snapshot: FaceSnapshot
}

type PreciseGazeTracker = {
  estimate: (video: HTMLVideoElement, timestampMs: number, previousSnapshot: FaceSnapshot | null) => PreciseGazeEstimate | null
}

const wasmBaseUrl =
  import.meta.env.VITE_FACE_LANDMARKER_WASM_URL ??
  'https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.35/wasm'

const modelAssetPath =
  import.meta.env.VITE_FACE_LANDMARKER_MODEL_URL ??
  'https://storage.googleapis.com/mediapipe-models/face_landmarker/face_landmarker/float16/1/face_landmarker.task'

const leftEyeIndices = collectConnectionIndices(FaceLandmarker.FACE_LANDMARKS_LEFT_EYE)
const rightEyeIndices = collectConnectionIndices(FaceLandmarker.FACE_LANDMARKS_RIGHT_EYE)
const leftIrisIndices = collectConnectionIndices(FaceLandmarker.FACE_LANDMARKS_LEFT_IRIS)
const rightIrisIndices = collectConnectionIndices(FaceLandmarker.FACE_LANDMARKS_RIGHT_IRIS)
const lipIndices = collectConnectionIndices(FaceLandmarker.FACE_LANDMARKS_LIPS)

let trackerPromise: Promise<PreciseGazeTracker | null> | null = null

function clamp(value: number, min: number, max: number) {
  return Math.min(max, Math.max(min, value))
}

function collectConnectionIndices(connections: Array<{ end: number; start: number }>) {
  const indices = new Set<number>()

  for (const connection of connections) {
    indices.add(connection.start)
    indices.add(connection.end)
  }

  return Array.from(indices)
}

function getAveragePoint(landmarks: NormalizedLandmark[], indices: number[]) {
  let totalX = 0
  let totalY = 0
  let totalZ = 0
  let count = 0

  for (const index of indices) {
    const landmark = landmarks[index]

    if (!landmark) {
      continue
    }

    totalX += landmark.x
    totalY += landmark.y
    totalZ += landmark.z
    count += 1
  }

  if (count === 0) {
    return null
  }

  return {
    x: totalX / count,
    y: totalY / count,
    z: totalZ / count,
  }
}

function getBounds(landmarks: NormalizedLandmark[], indices: number[]) {
  let minX = Number.POSITIVE_INFINITY
  let maxX = Number.NEGATIVE_INFINITY
  let minY = Number.POSITIVE_INFINITY
  let maxY = Number.NEGATIVE_INFINITY

  for (const index of indices) {
    const landmark = landmarks[index]

    if (!landmark) {
      continue
    }

    minX = Math.min(minX, landmark.x)
    maxX = Math.max(maxX, landmark.x)
    minY = Math.min(minY, landmark.y)
    maxY = Math.max(maxY, landmark.y)
  }

  if (!Number.isFinite(minX) || !Number.isFinite(maxX) || !Number.isFinite(minY) || !Number.isFinite(maxY)) {
    return null
  }

  return { maxX, maxY, minX, minY }
}

function findNoseTip(landmarks: NormalizedLandmark[]) {
  let best: NormalizedLandmark | null = null

  for (const landmark of landmarks) {
    if (!best || landmark.z < best.z) {
      best = landmark
    }
  }

  return best
}

function getBlendshapeScore(categories: Category[] | undefined, names: string[]) {
  if (!categories || categories.length === 0) {
    return null
  }

  const scoreMap = new Map(categories.map((category) => [category.categoryName, category.score]))
  const matched = names.map((name) => scoreMap.get(name)).filter((value): value is number => typeof value === 'number')

  if (matched.length === 0) {
    return null
  }

  return matched.reduce((sum, value) => sum + value, 0) / matched.length
}

function estimateEyeAlignment(
  landmarks: NormalizedLandmark[],
  blendshapeCategories: Category[] | undefined,
  eyeIndices: number[],
  irisIndices: number[],
) {
  const eyeBounds = getBounds(landmarks, eyeIndices)
  const irisCenter = getAveragePoint(landmarks, irisIndices)

  if (!eyeBounds || !irisCenter) {
    return null
  }

  const eyeWidth = Math.max(eyeBounds.maxX - eyeBounds.minX, 0.0001)
  const eyeHeight = Math.max(eyeBounds.maxY - eyeBounds.minY, 0.0001)
  const horizontalRatio = (irisCenter.x - eyeBounds.minX) / eyeWidth
  const verticalRatio = (irisCenter.y - eyeBounds.minY) / eyeHeight
  const horizontalOffset = Math.abs(horizontalRatio - 0.5) * 2
  const verticalOffset = Math.abs(verticalRatio - 0.5) * 2
  const geometricScore = clamp(Math.round(100 - (horizontalOffset * 70 + verticalOffset * 30)), 0, 100)

  const horizontalBlendshape =
    getBlendshapeScore(blendshapeCategories, ['eyeLookInLeft', 'eyeLookOutLeft', 'eyeLookInRight', 'eyeLookOutRight']) ?? 0
  const verticalBlendshape =
    getBlendshapeScore(blendshapeCategories, ['eyeLookUpLeft', 'eyeLookUpRight', 'eyeLookDownLeft', 'eyeLookDownRight']) ?? 0
  const blendshapePenalty = clamp(Math.round((horizontalBlendshape * 70 + verticalBlendshape * 30) * 100), 0, 80)

  return clamp(Math.round(geometricScore * 0.75 + (100 - blendshapePenalty) * 0.25), 0, 100)
}

function estimateHeadAlignment(landmarks: NormalizedLandmark[]) {
  const leftEyeCenter = getAveragePoint(landmarks, leftEyeIndices)
  const rightEyeCenter = getAveragePoint(landmarks, rightEyeIndices)
  const mouthCenter = getAveragePoint(landmarks, lipIndices)
  const noseTip = findNoseTip(landmarks)

  if (!leftEyeCenter || !rightEyeCenter || !mouthCenter || !noseTip) {
    return null
  }

  const eyeMidX = (leftEyeCenter.x + rightEyeCenter.x) / 2
  const eyeMidY = (leftEyeCenter.y + rightEyeCenter.y) / 2
  const interEyeDistance = Math.max(Math.abs(rightEyeCenter.x - leftEyeCenter.x), 0.0001)
  const yawOffset = Math.abs(noseTip.x - eyeMidX) / interEyeDistance
  const verticalSpan = Math.max(mouthCenter.y - eyeMidY, 0.0001)
  const noseVerticalRatio = (noseTip.y - eyeMidY) / verticalSpan
  const pitchOffset = Math.abs(noseVerticalRatio - 0.52) / 0.45

  return clamp(Math.round(100 - (yawOffset * 65 + pitchOffset * 35) * 100), 0, 100)
}

function estimateNonverbal(landmarks: NormalizedLandmark[], previousSnapshot: FaceSnapshot | null) {
  const bounds = getBounds(
    landmarks,
    landmarks.map((_, index) => index),
  )

  if (!bounds) {
    return { score: 45, snapshot: null }
  }

  const width = bounds.maxX - bounds.minX
  const height = bounds.maxY - bounds.minY
  const snapshot: FaceSnapshot = {
    area: Math.max(width * height, 0.0001),
    centerX: (bounds.minX + bounds.maxX) / 2,
    centerY: (bounds.minY + bounds.maxY) / 2,
  }

  if (!previousSnapshot) {
    return { score: 55, snapshot }
  }

  const movement =
    Math.abs(snapshot.centerX - previousSnapshot.centerX) +
    Math.abs(snapshot.centerY - previousSnapshot.centerY)
  const scaleShift = Math.abs(snapshot.area - previousSnapshot.area) / Math.max(snapshot.area, previousSnapshot.area, 0.0001)

  return {
    score: clamp(Math.round(35 + (movement * 180 + scaleShift * 140)), 0, 100),
    snapshot,
  }
}

function toEstimate(result: FaceLandmarkerResult, previousSnapshot: FaceSnapshot | null) {
  const landmarks = result.faceLandmarks[0]

  if (!landmarks || landmarks.length === 0) {
    return null
  }

  const blendshapeCategories = result.faceBlendshapes[0]?.categories
  const leftEyeScore = estimateEyeAlignment(landmarks, blendshapeCategories, leftEyeIndices, leftIrisIndices)
  const rightEyeScore = estimateEyeAlignment(landmarks, blendshapeCategories, rightEyeIndices, rightIrisIndices)
  const headScore = estimateHeadAlignment(landmarks)

  if (leftEyeScore === null || rightEyeScore === null || headScore === null) {
    return null
  }

  const eyeScore = Math.round((leftEyeScore + rightEyeScore) / 2)
  const postureStability = estimateNonverbal(landmarks, previousSnapshot)

  return {
    gazeScore: clamp(Math.round(headScore * 0.4 + eyeScore * 0.6), 0, 100),
    postureStabilityScore: postureStability.score,
    snapshot: postureStability.snapshot ?? previousSnapshot ?? { area: 0.1, centerX: 0.5, centerY: 0.5 },
  }
}

export async function loadPreciseGazeTracker() {
  if (!trackerPromise) {
    trackerPromise = (async () => {
      const vision = await FilesetResolver.forVisionTasks(wasmBaseUrl)
      const baseOptions = {
        modelAssetPath,
      } as const
      const createOptions = {
        baseOptions: {
          ...baseOptions,
          delegate: 'GPU' as const,
        },
        minFaceDetectionConfidence: 0.55,
        minFacePresenceConfidence: 0.55,
        minTrackingConfidence: 0.55,
        numFaces: 1,
        outputFaceBlendshapes: true,
        outputFacialTransformationMatrixes: true,
        runningMode: 'VIDEO' as const,
      }

      const faceLandmarker = await FaceLandmarker.createFromOptions(vision, createOptions).catch(() =>
        FaceLandmarker.createFromOptions(vision, {
          ...createOptions,
          baseOptions,
        }),
      )

      return {
        estimate(video: HTMLVideoElement, timestampMs: number, previousSnapshot: FaceSnapshot | null) {
          const result = faceLandmarker.detectForVideo(video, timestampMs)
          return toEstimate(result, previousSnapshot)
        },
      } satisfies PreciseGazeTracker
    })().catch(() => null)
  }

  return trackerPromise
}
