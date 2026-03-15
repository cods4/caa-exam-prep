import { useState } from 'react'
import { getSettings, saveSettings, clearAllAttempts } from '../storage'
import type { Settings } from '../types'

const subjects: { code: keyof Settings['timerMins']; label: string }[] = [
  { code: '32403', label: 'Literacy Reading' },
  { code: '32405', label: 'Literacy Writing' },
  { code: '32406', label: 'Numeracy' },
]

export default function SettingsPage() {
  const [settings, setSettings] = useState<Settings>(() => getSettings())
  const [saved, setSaved] = useState(false)
  const [showResetConfirm, setShowResetConfirm] = useState(false)
  const [resetDone, setResetDone] = useState(false)

  function updateTimer(code: keyof Settings['timerMins'], value: number) {
    setSettings((prev) => ({
      ...prev,
      timerMins: { ...prev.timerMins, [code]: value },
    }))
    setSaved(false)
  }

  function updateTheme(theme: Settings['theme']) {
    setSettings((prev) => ({ ...prev, theme }))
    setSaved(false)
  }

  function handleSave() {
    saveSettings(settings)
    // Apply theme immediately
    const root = document.documentElement
    if (settings.theme === 'dark') root.classList.add('dark')
    else if (settings.theme === 'light') root.classList.remove('dark')
    else {
      const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches
      root.classList.toggle('dark', prefersDark)
    }
    setSaved(true)
    setTimeout(() => setSaved(false), 2000)
  }

  function handleReset() {
    clearAllAttempts()
    setShowResetConfirm(false)
    setResetDone(true)
    setTimeout(() => setResetDone(false), 3000)
  }

  return (
    <div className="max-w-lg">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-gray-100">Settings</h1>
      </div>

      <div className="space-y-5">
        {/* Theme */}
        <div className="bg-white dark:bg-gray-900 rounded-xl border border-gray-200 dark:border-gray-800 p-5">
          <h2 className="font-semibold text-gray-800 dark:text-gray-200 mb-4">Appearance</h2>
          <div className="grid grid-cols-3 gap-3">
            {(['light', 'dark', 'system'] as const).map((mode) => (
              <button
                key={mode}
                onClick={() => updateTheme(mode)}
                className={`p-3 rounded-xl border-2 transition-all ${
                  settings.theme === mode
                    ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/30'
                    : 'border-gray-200 dark:border-gray-700 hover:border-gray-300 dark:hover:border-gray-600'
                }`}
              >
                <div className="text-2xl mb-1">
                  {mode === 'light' ? '☀️' : mode === 'dark' ? '🌙' : '⚙️'}
                </div>
                <div className="text-sm font-medium text-gray-800 dark:text-gray-200 capitalize">{mode}</div>
              </button>
            ))}
          </div>
        </div>

        {/* Timer durations */}
        <div className="bg-white dark:bg-gray-900 rounded-xl border border-gray-200 dark:border-gray-800 p-5">
          <h2 className="font-semibold text-gray-800 dark:text-gray-200 mb-1">Timer Defaults</h2>
          <p className="text-sm text-gray-400 dark:text-gray-500 mb-4">Set the default timer duration for each subject</p>
          <div className="space-y-4">
            {subjects.map(({ code, label }) => (
              <div key={code}>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">
                  {label}
                </label>
                <div className="flex items-center gap-3">
                  <input
                    type="range"
                    min={10}
                    max={120}
                    step={5}
                    value={settings.timerMins[code]}
                    onChange={(e) => updateTimer(code, parseInt(e.target.value))}
                    className="flex-1 accent-blue-600"
                  />
                  <span className="text-sm font-mono w-16 text-gray-700 dark:text-gray-200">
                    {settings.timerMins[code]} min
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="flex justify-end">
          <button
            onClick={handleSave}
            className="px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
          >
            {saved ? '✓ Saved!' : 'Save settings'}
          </button>
        </div>

        {/* Danger zone */}
        <div className="bg-white dark:bg-gray-900 rounded-xl border border-red-200 dark:border-red-900 p-5">
          <h2 className="font-semibold text-red-700 dark:text-red-400 mb-1">Danger zone</h2>
          <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">
            This will permanently delete all your practice records and self-assessments.
          </p>
          {resetDone && (
            <p className="text-sm text-green-600 dark:text-green-400 mb-3">✓ All progress has been reset.</p>
          )}
          {!showResetConfirm ? (
            <button
              onClick={() => setShowResetConfirm(true)}
              className="px-4 py-2 rounded-lg border border-red-300 dark:border-red-700 text-red-600 dark:text-red-400 text-sm font-medium hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors"
            >
              Reset all progress
            </button>
          ) : (
            <div className="flex items-center gap-3">
              <p className="text-sm text-gray-700 dark:text-gray-300 font-medium">Are you sure?</p>
              <button
                onClick={handleReset}
                className="px-4 py-2 rounded-lg bg-red-600 hover:bg-red-700 text-white text-sm font-medium transition-colors"
              >
                Yes, delete all
              </button>
              <button
                onClick={() => setShowResetConfirm(false)}
                className="px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 text-sm font-medium hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
              >
                Cancel
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
