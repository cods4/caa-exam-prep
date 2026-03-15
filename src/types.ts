export type Rating = 'not-attempted' | 'needs-work' | 'getting-there' | 'got-it'

export interface Attempt {
  paperId: string
  date: string // ISO string
  rating: Rating
  notes?: string
  durationMins?: number
}

export interface Settings {
  theme: 'light' | 'dark' | 'system'
  timerMins: {
    '32403': number
    '32405': number
    '32406': number
  }
}

export const DEFAULT_SETTINGS: Settings = {
  theme: 'system',
  timerMins: {
    '32403': 45,
    '32405': 40,
    '32406': 50,
  },
}
