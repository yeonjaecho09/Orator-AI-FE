import { Navigate, Route, Routes } from 'react-router-dom'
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
    <Routes>
      <Route element={<RootLayout />}>
        <Route path="/" element={<MainPage />} />
        <Route path="/analysis" element={<AnalysisPage />} />
        <Route path="/history" element={<HistoryPage />} />
      </Route>
      <Route path="/main" element={<Navigate to="/" replace />} />
      <Route path="/landing" element={<LandingPage />} />
      <Route path="/login" element={<LoginPage />} />
      <Route path="/recording" element={<RecordingPage />} />
      <Route path="/signup" element={<SignupPage />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}
