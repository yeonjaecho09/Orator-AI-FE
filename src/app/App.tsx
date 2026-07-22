import { Navigate, Route, Routes } from 'react-router-dom'
import { AuthProvider, RedirectIfAuthenticated, RequireAuth } from '../features/auth/model/AuthContext'
import { routes } from '../shared/routing/routes'
import { RootLayout } from './layouts/root-layout'
import { LandingPage } from '../pages/landing'
import { LoginPage } from '../pages/login'
import { AnalysisPage } from '../pages/analysis'
import { HistoryPage } from '../pages/history'
import { MainPage } from '../pages/main'
import { RecordingPage } from '../pages/recording'
import { SignupPage } from '../pages/signup'

export function App() {
  return (
    <AuthProvider>
      <Routes>
        <Route path={routes.landing} element={<LandingPage />} />

        <Route element={<RequireAuth />}>
          <Route element={<RootLayout />}>
            <Route path={routes.main} element={<MainPage />} />
            <Route path={routes.analysis} element={<AnalysisPage />} />
            <Route path={routes.history} element={<HistoryPage />} />
          </Route>
          <Route path={routes.recording} element={<RecordingPage />} />
        </Route>

        <Route element={<RedirectIfAuthenticated />}>
          <Route path={routes.login} element={<LoginPage />} />
          <Route path={routes.signup} element={<SignupPage />} />
        </Route>

        <Route path={routes.legacyLanding} element={<Navigate to={routes.landing} replace />} />
        <Route path="*" element={<Navigate to={routes.landing} replace />} />
      </Routes>
    </AuthProvider>
  )
}
