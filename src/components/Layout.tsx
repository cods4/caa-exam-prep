import { Outlet, NavLink } from 'react-router-dom'
import type { Settings } from '../types'

interface Props {
  theme: Settings['theme']
  setTheme: (t: Settings['theme']) => void
}

export default function Layout({ theme, setTheme }: Props) {
  const nextTheme = theme === 'light' ? 'dark' : theme === 'dark' ? 'system' : 'light'
  const themeIcon = theme === 'light' ? '☀️' : theme === 'dark' ? '🌙' : '⚙️'
  const themeLabel = theme === 'light' ? 'Light' : theme === 'dark' ? 'Dark' : 'System'

  const navClass = ({ isActive }: { isActive: boolean }) =>
    `px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
      isActive
        ? 'bg-blue-100 dark:bg-blue-900 text-blue-700 dark:text-blue-300'
        : 'text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800'
    }`

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950 text-gray-900 dark:text-gray-100 transition-colors">
      <header className="bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-800 sticky top-0 z-10">
        <div className="max-w-5xl mx-auto px-4 h-14 flex items-center justify-between gap-4">
          <NavLink to="/" className="font-bold text-lg text-blue-600 dark:text-blue-400 shrink-0">
            CAA Prep
          </NavLink>
          <nav className="flex items-center gap-1 overflow-x-auto">
            <NavLink to="/" end className={navClass}>Home</NavLink>
            <NavLink to="/subject/32403" className={navClass}>Reading</NavLink>
            <NavLink to="/subject/32405" className={navClass}>Writing</NavLink>
            <NavLink to="/subject/32406" className={navClass}>Numeracy</NavLink>
            <NavLink to="/progress" className={navClass}>Progress</NavLink>
            <NavLink to="/about" className={navClass}>About</NavLink>
            <NavLink to="/settings" className={navClass}>Settings</NavLink>
          </nav>
          <button
            onClick={() => setTheme(nextTheme)}
            className="shrink-0 px-3 py-1.5 rounded-lg text-sm bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors flex items-center gap-1.5"
            aria-label={`Theme: ${themeLabel}. Click to switch`}
          >
            <span>{themeIcon}</span>
            <span className="hidden sm:inline text-gray-600 dark:text-gray-300">{themeLabel}</span>
          </button>
        </div>
      </header>
      <main className="max-w-5xl mx-auto px-4 py-6">
        <Outlet />
      </main>
    </div>
  )
}
