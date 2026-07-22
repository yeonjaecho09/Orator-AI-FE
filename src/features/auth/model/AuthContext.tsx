/* eslint-disable react-refresh/only-export-components */
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type PropsWithChildren,
} from 'react'
import { Navigate, Outlet, useLocation } from 'react-router-dom'
import {
  AuthApiError,
  getSession,
  isAuthApiError,
  login,
  logout,
  signup,
  type AuthUser,
} from './authApi'
import { subscribeUnauthorized } from './authSessionEvents'
import { useNavigate } from 'react-router-dom'
import { routes } from '../../../shared/routing/routes'

type AuthActionResult =
  | { ok: true }
  | { message: string; ok: false }

type AuthContextValue = {
  isAuthenticated: boolean
  isLoading: boolean
  login: (payload: { email: string; password: string }) => Promise<AuthActionResult>
  logout: () => Promise<void>
  refreshSession: () => Promise<void>
  signup: (payload: { email: string; password: string }) => Promise<AuthActionResult>
  user: AuthUser | null
}

const AuthContext = createContext<AuthContextValue | null>(null)

export function AuthProvider({ children }: PropsWithChildren) {
  const navigate = useNavigate()
  const [user, setUser] = useState<AuthUser | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const sessionRequestIdRef = useRef(0)

  const refreshSession = useCallback(async () => {
    const requestId = sessionRequestIdRef.current + 1
    sessionRequestIdRef.current = requestId

    try {
      const response = await getSession()

      if (sessionRequestIdRef.current === requestId) {
        setUser(response.user ?? null)
      }
    } catch {

      if (sessionRequestIdRef.current === requestId) {
        setUser(null)
      }
    } finally {

      if (sessionRequestIdRef.current === requestId) {
        setIsLoading(false)
      }
    }
  }, [])

  useEffect(() => {
    let cancelled = false

    async function loadInitialSession() {
      const requestId = sessionRequestIdRef.current + 1
      sessionRequestIdRef.current = requestId

      try {
        const response = await getSession()

        if (!cancelled && sessionRequestIdRef.current === requestId) {
          setUser(response.user ?? null)
        }
      } catch {
        if (!cancelled && sessionRequestIdRef.current === requestId) {
          setUser(null)
        }
      } finally {
        if (!cancelled && sessionRequestIdRef.current === requestId) {
          setIsLoading(false)
        }
      }
    }

    void loadInitialSession()

    return () => {
      cancelled = true
    }
  }, [])

  useEffect(() => {
    return subscribeUnauthorized(() => {
      setUser(null)
      setIsLoading(false)

      const currentPath = `${window.location.pathname}${window.location.search}`
      if (window.location.pathname === routes.login || window.location.pathname === routes.signup) {
        return
      }

      navigate(routes.login, {
        replace: true,
        state: {
          from: {
            pathname: currentPath,
          },
        },
      })
    })
  }, [navigate])

  const handleLogin = useCallback(async (payload: { email: string; password: string }) => {
    try {
      await login(payload)
      const response = await getSession()

      if (!response.user) {
        throw new AuthApiError('로그인은 성공했지만 세션이 확인되지 않았습니다. 다시 시도해 주세요.', 401)
      }

      sessionRequestIdRef.current += 1
      setUser(response.user)
      setIsLoading(false)
      return { ok: true } as const
    } catch (error) {
      return {
        ok: false as const,
        message: isAuthApiError(error) ? error.message : '로그인 처리 중 오류가 발생했습니다.',
      }
    }
  }, [])

  const handleSignup = useCallback(async (payload: { email: string; password: string }) => {
    try {
      await signup(payload)
      const response = await getSession()

      if (!response.user) {
        throw new AuthApiError('회원가입은 완료됐지만 세션이 확인되지 않았습니다. 다시 로그인해 주세요.', 401)
      }

      sessionRequestIdRef.current += 1
      setUser(response.user)
      setIsLoading(false)
      return { ok: true } as const
    } catch (error) {
      return {
        ok: false as const,
        message: isAuthApiError(error) ? error.message : '회원가입 처리 중 오류가 발생했습니다.',
      }
    }
  }, [])

  const handleLogout = useCallback(async () => {
    try {
      await logout()
    } finally {
      sessionRequestIdRef.current += 1
      setUser(null)
      setIsLoading(false)
      navigate(routes.landing, { replace: true })
    }
  }, [navigate])

  const value = useMemo<AuthContextValue>(
    () => ({
      isAuthenticated: Boolean(user),
      isLoading,
      login: handleLogin,
      logout: handleLogout,
      refreshSession,
      signup: handleSignup,
      user,
    }),
    [handleLogin, handleLogout, handleSignup, isLoading, refreshSession, user],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const context = useContext(AuthContext)

  if (!context) {
    throw new Error('useAuth must be used within AuthProvider')
  }

  return context
}

export function RequireAuth() {
  const { isAuthenticated, isLoading } = useAuth()
  const location = useLocation()

  if (isLoading) {
    return null
  }

  if (!isAuthenticated) {
    return <Navigate to={routes.login} replace state={{ from: location }} />
  }

  return <Outlet />
}

export function RedirectIfAuthenticated() {
  const { isAuthenticated, isLoading } = useAuth()

  if (isLoading) {
    return null
  }

  if (isAuthenticated) {
    return <Navigate to={routes.main} replace />
  }

  return <Outlet />
}
