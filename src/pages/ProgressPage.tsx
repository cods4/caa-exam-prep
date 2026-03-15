import { papers } from '../data/papers'
import { getAttempts } from '../storage'
import RatingBadge from '../components/RatingBadge'
import { useNavigate } from 'react-router-dom'
import type { Rating } from '../types'

const subjects = [
  { code: '32403', name: 'Literacy Reading', short: 'Reading' },
  { code: '32405', name: 'Literacy Writing', short: 'Writing' },
  { code: '32406', name: 'Numeracy', short: 'Numeracy' },
] as const

const ratingPoints: Record<Rating, number> = {
  'got-it': 3,
  'getting-there': 2,
  'needs-work': 1,
  'not-attempted': 0,
}

export default function ProgressPage() {
  const navigate = useNavigate()
  const attempts = getAttempts()
  const examPapers = papers.filter((p) => p.type === 'exam')
  const attemptMap = new Map(attempts.map((a) => [a.paperId, a]))

  const attempted = examPapers.filter((p) => attemptMap.has(p.id))
  const totalPoints = attempted.reduce((sum, p) => {
    const a = attemptMap.get(p.id)!
    return sum + ratingPoints[a.rating]
  }, 0)
  const maxPoints = attempted.length * 3
  const avgPct = maxPoints > 0 ? Math.round((totalPoints / maxPoints) * 100) : 0

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-gray-100">Progress</h1>
        <p className="text-gray-500 dark:text-gray-400 text-sm mt-1">Track your practice across all exam papers</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-4 mb-8">
        <div className="bg-white dark:bg-gray-900 rounded-xl border border-gray-200 dark:border-gray-800 p-4 text-center">
          <div className="text-3xl font-bold text-blue-600 dark:text-blue-400">{attempted.length}</div>
          <div className="text-xs text-gray-500 dark:text-gray-400 mt-1">Papers attempted</div>
        </div>
        <div className="bg-white dark:bg-gray-900 rounded-xl border border-gray-200 dark:border-gray-800 p-4 text-center">
          <div className="text-3xl font-bold text-gray-700 dark:text-gray-200">{examPapers.length}</div>
          <div className="text-xs text-gray-500 dark:text-gray-400 mt-1">Total exam papers</div>
        </div>
        <div className="bg-white dark:bg-gray-900 rounded-xl border border-gray-200 dark:border-gray-800 p-4 text-center">
          <div className="text-3xl font-bold text-green-600 dark:text-green-400">{avgPct}%</div>
          <div className="text-xs text-gray-500 dark:text-gray-400 mt-1">Average rating</div>
        </div>
      </div>

      {/* Per-subject tables */}
      {subjects.map((subj) => {
        const subjectExams = examPapers
          .filter((p) => p.subject === subj.code)
          .sort((a, b) => b.year - a.year || a.label.localeCompare(b.label))

        const subjAttempted = subjectExams.filter((p) => attemptMap.has(p.id)).length

        return (
          <div key={subj.code} className="mb-6 bg-white dark:bg-gray-900 rounded-xl border border-gray-200 dark:border-gray-800 overflow-hidden">
            <div className="px-5 py-3 bg-gray-50 dark:bg-gray-800/50 border-b border-gray-200 dark:border-gray-800 flex items-center justify-between">
              <h2 className="font-semibold text-gray-700 dark:text-gray-300">{subj.name}</h2>
              <span className="text-sm text-gray-400 dark:text-gray-500">
                {subjAttempted} / {subjectExams.length} attempted
              </span>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-gray-100 dark:border-gray-800">
                    <th className="text-left px-5 py-2.5 text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wide">Paper</th>
                    <th className="text-left px-3 py-2.5 text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wide">Rating</th>
                    <th className="text-left px-3 py-2.5 text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wide">Date</th>
                    <th className="px-3 py-2.5"></th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100 dark:divide-gray-800">
                  {subjectExams.map((paper) => {
                    const attempt = attemptMap.get(paper.id)
                    return (
                      <tr key={paper.id} className="hover:bg-gray-50 dark:hover:bg-gray-800/40 transition-colors">
                        <td className="px-5 py-3 font-medium text-gray-800 dark:text-gray-200">{paper.label}</td>
                        <td className="px-3 py-3">
                          <RatingBadge rating={attempt?.rating ?? 'not-attempted'} />
                        </td>
                        <td className="px-3 py-3 text-gray-400 dark:text-gray-500 text-xs">
                          {attempt
                            ? new Date(attempt.date).toLocaleDateString('en-NZ', { day: 'numeric', month: 'short', year: 'numeric' })
                            : '—'}
                        </td>
                        <td className="px-3 py-3 text-right">
                          <button
                            onClick={() => navigate(`/practice/${paper.id}`)}
                            className="px-3 py-1 rounded-lg text-xs font-medium text-blue-600 dark:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-900/30 transition-colors"
                          >
                            {attempt ? 'Retry' : 'Practice'}
                          </button>
                        </td>
                      </tr>
                    )
                  })}
                </tbody>
              </table>
            </div>
          </div>
        )
      })}
    </div>
  )
}
