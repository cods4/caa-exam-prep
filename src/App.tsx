import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { useTheme } from './hooks/useTheme'
import Layout from './components/Layout'
import HomePage from './pages/HomePage'
import SubjectPage from './pages/SubjectPage'
import PracticePage from './pages/PracticePage'
import QuizPage from './pages/QuizPage'
import ProgressPage from './pages/ProgressPage'
import SettingsPage from './pages/SettingsPage'
import AboutPage from './pages/AboutPage'

export default function App() {
  const { theme, setTheme } = useTheme()

  return (
    <BrowserRouter basename="/caa-exam-prep">
      <Routes>
        <Route path="/" element={<Layout theme={theme} setTheme={setTheme} />}>
          <Route index element={<HomePage />} />
          <Route path="subject/:subjectCode" element={<SubjectPage />} />
          <Route path="progress" element={<ProgressPage />} />
          <Route path="settings" element={<SettingsPage />} />
          <Route path="about" element={<AboutPage />} />
        </Route>
        <Route path="/practice/:paperId" element={<PracticePage />} />
        <Route path="/quiz/:paperId" element={<QuizPage />} />
      </Routes>
    </BrowserRouter>
  )
}
