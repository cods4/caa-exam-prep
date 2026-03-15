import { useState, useEffect, useRef, useCallback } from 'react'
import { useParams, useNavigate, Link } from 'react-router-dom'
import { papers } from '../data/papers'
import { getSettings, saveAttempt, getAttemptForPaper } from '../storage'
import type { Rating } from '../types'
import RatingBadge from '../components/RatingBadge'

const ratings: { value: Rating; label: string; icon: string }[] = [
  { value: 'not-attempted', label: 'Not attempted', icon: '⬜' },
  { value: 'needs-work', label: 'Needs work', icon: '🔴' },
  { value: 'getting-there', label: 'Getting there', icon: '🟡' },
  { value: 'got-it', label: 'Got it!', icon: '🟢' },
]

function formatTime(secs: number): string {
  const m = Math.floor(Math.abs(secs) / 60)
  const s = Math.abs(secs) % 60
  const sign = secs < 0 ? '-' : ''
  return `${sign}${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`
}

export default function PracticePage() {
  const { paperId } = useParams<{ paperId: string }>()
  const navigate = useNavigate()

  const paper = papers.find((p) => p.id === paperId)
  const settings = getSettings()

  const totalMins = paper ? settings.timerMins[paper.subject as keyof typeof settings.timerMins] ?? 60 : 60
  const totalSecs = totalMins * 60

  const [secondsLeft, setSecondsLeft] = useState(totalSecs)
  const [running, setRunning] = useState(true)
  const [timedOut, setTimedOut] = useState(false)
  const [showModal, setShowModal] = useState(false)
  const [selectedRating, setSelectedRating] = useState<Rating>('not-attempted')
  const [notes, setNotes] = useState('')
  const [saved, setSaved] = useState(false)
  const startTime = useRef(Date.now())
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null)

  // Pre-fill from existing attempt
  useEffect(() => {
    if (paperId) {
      const existing = getAttemptForPaper(paperId)
      if (existing) {
        setSelectedRating(existing.rating)
        setNotes(existing.notes ?? '')
      }
    }
  }, [paperId])

  useEffect(() => {
    if (!running) return
    intervalRef.current = setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          clearInterval(intervalRef.current!)
          setRunning(false)
          setTimedOut(true)
          return 0
        }
        return prev - 1
      })
    }, 1000)
    return () => clearInterval(intervalRef.current!)
  }, [running])

  const endSession = useCallback(() => {
    setRunning(false)
    setShowModal(true)
  }, [])

  const handleSave = () => {
    if (!paperId) return
    const elapsed = Math.round((Date.now() - startTime.current) / 60000)
    saveAttempt({
      paperId,
      date: new Date().toISOString(),
      rating: selectedRating,
      notes: notes.trim() || undefined,
      durationMins: elapsed,
    })
    setSaved(true)
  }

  const pct = (secondsLeft / totalSecs) * 100
  const timerColor = secondsLeft > totalSecs * 0.25
    ? 'text-gray-800 dark:text-gray-100'
    : secondsLeft > 0
    ? 'text-orange-600 dark:text-orange-400'
    : 'text-red-600 dark:text-red-400'

  // Find related answer schedule
  const relatedSchedule = paper
    ? papers.find(
        (p) =>
          p.subject === paper.subject &&
          p.year === paper.year &&
          p.type === 'schedule'
      )
    : null

  if (!paper) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-950 flex items-center justify-center">
        <div className="text-center">
          <p className="text-gray-500 dark:text-gray-400 mb-4">Paper not found.</p>
          <Link to="/" className="text-blue-600 dark:text-blue-400 hover:underline">← Back to home</Link>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen flex flex-col bg-gray-100 dark:bg-gray-950 text-gray-900 dark:text-gray-100">
      {/* Header bar */}
      <header className="bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-800 px-4 py-3 flex items-center gap-4 flex-wrap">
        <div className="flex-1 min-w-0">
          <div className="text-xs text-gray-400 dark:text-gray-500 font-medium uppercase tracking-wide">
            {paper.subjectName}
          </div>
          <div className="font-semibold text-gray-900 dark:text-gray-100 truncate text-sm">
            {paper.label}
          </div>
        </div>

        {/* Timer */}
        <div className="flex items-center gap-3">
          <div className="flex flex-col items-center">
            <div className={`text-2xl font-mono font-bold tabular-nums ${timerColor}`}>
              {formatTime(secondsLeft)}
            </div>
            {/* Progress ring — simple bar */}
            <div className="w-24 h-1.5 bg-gray-200 dark:bg-gray-700 rounded-full mt-1 overflow-hidden">
              <div
                className={`h-full rounded-full transition-all ${
                  pct > 25 ? 'bg-blue-500' : pct > 0 ? 'bg-orange-500' : 'bg-red-500'
                }`}
                style={{ width: `${pct}%` }}
              />
            </div>
          </div>

          <div className="flex gap-2">
            <button
              onClick={() => setRunning((r) => !r)}
              className="px-3 py-2 rounded-lg border border-gray-300 dark:border-gray-600 text-sm font-medium hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
              aria-label={running ? 'Pause timer' : 'Resume timer'}
            >
              {running ? '⏸ Pause' : '▶ Resume'}
            </button>
            <button
              onClick={endSession}
              className="px-3 py-2 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium transition-colors"
            >
              End session
            </button>
          </div>
        </div>
      </header>

      {/* Time's up banner */}
      {timedOut && !showModal && (
        <div className="bg-amber-50 dark:bg-amber-900/30 border-b border-amber-200 dark:border-amber-800 px-4 py-3 flex items-center justify-between">
          <span className="text-amber-700 dark:text-amber-400 font-medium">⏰ Time's up! Great effort.</span>
          <div className="flex gap-2">
            {relatedSchedule && (
              <a
                href={relatedSchedule.path}
                target="_blank"
                rel="noopener noreferrer"
                className="px-3 py-1.5 rounded-lg bg-amber-600 hover:bg-amber-700 text-white text-sm font-medium"
              >
                View answers
              </a>
            )}
            <button
              onClick={() => setShowModal(true)}
              className="px-3 py-1.5 rounded-lg bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-gray-200 text-sm font-medium hover:bg-gray-300 dark:hover:bg-gray-600"
            >
              Self-assess
            </button>
          </div>
        </div>
      )}

      {/* PDF Viewer */}
      <div className="flex-1 p-2">
        <iframe
          src={paper.path}
          className="w-full h-full min-h-[calc(100vh-140px)] rounded-lg shadow-sm"
          title={paper.label}
        />
      </div>

      {/* Self-Assessment Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black/50 dark:bg-black/70 flex items-center justify-center z-50 p-4">
          <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-2xl w-full max-w-md p-6">
            <h2 className="text-xl font-bold text-gray-900 dark:text-gray-100 mb-1">Self-Assessment</h2>
            <p className="text-gray-500 dark:text-gray-400 text-sm mb-5">{paper.label} · {paper.subjectName}</p>

            {!saved ? (
              <>
                <div className="grid grid-cols-2 gap-3 mb-5">
                  {ratings.map((r) => (
                    <button
                      key={r.value}
                      onClick={() => setSelectedRating(r.value)}
                      className={`p-3 rounded-xl border-2 text-left transition-all ${
                        selectedRating === r.value
                          ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/30'
                          : 'border-gray-200 dark:border-gray-700 hover:border-gray-300 dark:hover:border-gray-600'
                      }`}
                    >
                      <div className="text-xl mb-1">{r.icon}</div>
                      <div className="text-sm font-medium text-gray-800 dark:text-gray-200">{r.label}</div>
                    </button>
                  ))}
                </div>

                <div className="mb-5">
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">
                    Notes (optional)
                  </label>
                  <textarea
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="What did you find tricky? What do you need to review?"
                    className="w-full px-3 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 text-sm resize-none focus:outline-none focus:ring-2 focus:ring-blue-500"
                    rows={3}
                  />
                </div>

                {relatedSchedule && (
                  <div className="mb-5 p-3 rounded-lg bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800 flex items-center justify-between">
                    <span className="text-sm text-amber-700 dark:text-amber-400">Check your answers first?</span>
                    <a
                      href={relatedSchedule.path}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm font-medium text-amber-700 dark:text-amber-400 hover:underline"
                    >
                      View schedule →
                    </a>
                  </div>
                )}

                <div className="flex gap-3">
                  <button
                    onClick={() => navigate(-1)}
                    className="flex-1 px-4 py-2.5 rounded-xl border border-gray-300 dark:border-gray-600 text-sm font-medium text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={handleSave}
                    className="flex-1 px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium transition-colors"
                  >
                    Save & finish
                  </button>
                </div>
              </>
            ) : (
              <div className="text-center py-4">
                <div className="text-4xl mb-3">✅</div>
                <p className="text-gray-700 dark:text-gray-300 font-medium mb-1">Saved!</p>
                <div className="mb-5">
                  <RatingBadge rating={selectedRating} />
                </div>
                <div className="flex gap-3">
                  <button
                    onClick={() => navigate(-1)}
                    className="flex-1 px-4 py-2.5 rounded-xl border border-gray-300 dark:border-gray-600 text-sm font-medium text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
                  >
                    Back
                  </button>
                  <button
                    onClick={() => navigate('/')}
                    className="flex-1 px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium transition-colors"
                  >
                    Home
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  )
}
