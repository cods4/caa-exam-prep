import { useEffect, useState } from 'react'
import { getSettings, saveSettings } from '../storage'
import type { Settings } from '../types'

type ThemeMode = Settings['theme']

function applyTheme(mode: ThemeMode) {
  const root = document.documentElement
  if (mode === 'dark') {
    root.classList.add('dark')
  } else if (mode === 'light') {
    root.classList.remove('dark')
  } else {
    // system
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches
    root.classList.toggle('dark', prefersDark)
  }
}

export function useTheme() {
  const [theme, setTheme] = useState<ThemeMode>(() => getSettings().theme)

  useEffect(() => {
    applyTheme(theme)
    const settings = getSettings()
    saveSettings({ ...settings, theme })
  }, [theme])

  // Listen to system preference changes when in system mode
  useEffect(() => {
    if (theme !== 'system') return
    const mq = window.matchMedia('(prefers-color-scheme: dark)')
    const handler = () => applyTheme('system')
    mq.addEventListener('change', handler)
    return () => mq.removeEventListener('change', handler)
  }, [theme])

  return { theme, setTheme }
}
