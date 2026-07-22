export const routes = {
  analysis: '/analysis',
  history: '/history',
  landing: '/',
  legacyLanding: '/landing',
  login: '/login',
  main: '/main',
  recording: '/recording',
  signup: '/signup',
} as const

export function buildAnalysisRoute(sessionId: string) {
  return `${routes.analysis}?sessionId=${encodeURIComponent(sessionId)}`
}
