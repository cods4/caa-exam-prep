import type { Attempt, Settings } from './types'
import { DEFAULT_SETTINGS } from './types'

const ATTEMPTS_KEY = 'caa-attempts'
const SETTINGS_KEY = 'caa-settings'

export function getAttempts(): Attempt[] {
  try {
    const raw = localStorage.getItem(ATTEMPTS_KEY)
    return raw ? JSON.parse(raw) : []
  } catch {
    return []
  }
}

export function saveAttempt(attempt: Attempt): void {
  const attempts = getAttempts()
  const idx = attempts.findIndex((a) => a.paperId === attempt.paperId)
  if (idx >= 0) {
    attempts[idx] = attempt
  } else {
    attempts.push(attempt)
  }
  localStorage.setItem(ATTEMPTS_KEY, JSON.stringify(attempts))
}

export function getAttemptForPaper(paperId: string): Attempt | undefined {
  return getAttempts().find((a) => a.paperId === paperId)
}

export function clearAllAttempts(): void {
  localStorage.removeItem(ATTEMPTS_KEY)
}

export function getSettings(): Settings {
  try {
    const raw = localStorage.getItem(SETTINGS_KEY)
    if (!raw) return DEFAULT_SETTINGS
    return { ...DEFAULT_SETTINGS, ...JSON.parse(raw) }
  } catch {
    return DEFAULT_SETTINGS
  }
}

export function saveSettings(settings: Settings): void {
  localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings))
}
