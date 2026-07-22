import { notifyUnauthorized } from './authSessionEvents'

export type AuthUser = {
  createdAt: string
  email: string
  id: string
}

type AuthSuccess = {
  ok: true
  user?: AuthUser | null
}

type AuthFailure = {
  code?: string
  error?: string
  ok: false
}

type AuthResponse = AuthSuccess | AuthFailure

export class AuthApiError extends Error {
  code?: string
  status: number

  constructor(message: string, status: number, code?: string) {
    super(message)
    this.name = 'AuthApiError'
    this.status = status
    this.code = code
  }
}

const apiBaseUrl = (import.meta.env.VITE_API_BASE_URL ?? '').replace(/\/$/, '')

function getDefaultAuthError(status: number) {
  if (status === 400) {
    return '입력한 값을 다시 확인해 주세요.'
  }

  if (status === 401) {
    return '이메일 또는 비밀번호가 올바르지 않습니다.'
  }

  if (status >= 500) {
    return '인증 처리 중 서버 오류가 발생했습니다.'
  }

  return `인증 요청에 실패했습니다. (${status})`
}

function getFailurePayload(payload: AuthResponse | null): AuthFailure | null {
  if (!payload || payload.ok) {
    return null
  }

  return payload
}

async function request(path: string, init: RequestInit): Promise<AuthSuccess> {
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
    throw new AuthApiError('백엔드 서버에 연결할 수 없습니다. 서버 실행 상태를 확인해 주세요.', 0)
  }

  const isJson = response.headers.get('content-type')?.includes('application/json')
  const payload = isJson ? ((await response.json()) as AuthResponse) : null
  const failure = getFailurePayload(payload)

  if (!response.ok || failure) {
    if (response.status === 401 && path !== '/api/auth/login' && path !== '/api/auth/signup') {
      notifyUnauthorized()
    }

    throw new AuthApiError(
      failure?.error ?? getDefaultAuthError(response.status),
      response.status,
      failure?.code,
    )
  }

  if (!payload) {
    throw new AuthApiError('인증 응답을 해석할 수 없습니다.', response.status)
  }

  if (!payload.ok) {
    throw new AuthApiError(payload.error ?? getDefaultAuthError(response.status), response.status, payload.code)
  }

  return payload
}

export function isAuthApiError(error: unknown): error is AuthApiError {
  return error instanceof AuthApiError
}

export async function login(payload: { email: string; password: string }) {
  return request('/api/auth/login', {
    method: 'POST',
    body: JSON.stringify(payload),
  })
}

export async function signup(payload: { email: string; password: string }) {
  return request('/api/auth/signup', {
    method: 'POST',
    body: JSON.stringify(payload),
  })
}

export async function logout() {
  return request('/api/auth/logout', {
    method: 'POST',
    body: JSON.stringify({}),
  })
}

export async function getSession() {
  return request('/api/auth/session', {
    method: 'GET',
  })
}
