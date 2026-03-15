import { useNavigate } from 'react-router-dom'
import { papers } from '../data/papers'
import { getAttempts } from '../storage'
import type { SubjectCode } from '../data/papers'

const subjects: { code: SubjectCode; name: string; path: string; icon: string; color: string }[] = [
  { code: '32403', name: 'Literacy Reading', path: '/subject/32403', icon: '📖', color: 'blue' },
  { code: '32405', name: 'Literacy Writing', path: '/subject/32405', icon: '✏️', color: 'purple' },
  { code: '32406', name: 'Numeracy', path: '/subject/32406', icon: '🔢', color: 'green' },
]

const colorMap: Record<string, string> = {
  blue: 'from-blue-500 to-blue-600',
  purple: 'from-purple-500 to-purple-600',
  green: 'from-green-500 to-green-600',
}

const bgMap: Record<string, string> = {
  blue: 'bg-blue-50 dark:bg-blue-950/30 border-blue-200 dark:border-blue-800',
  purple: 'bg-purple-50 dark:bg-purple-950/30 border-purple-200 dark:border-purple-800',
  green: 'bg-green-50 dark:bg-green-950/30 border-green-200 dark:border-green-800',
}

const barMap: Record<string, string> = {
  blue: 'bg-blue-500',
  purple: 'bg-purple-500',
  green: 'bg-green-500',
}

const btnMap: Record<string, string> = {
  blue: 'bg-blue-600 hover:bg-blue-700 focus:ring-blue-500',
  purple: 'bg-purple-600 hover:bg-purple-700 focus:ring-purple-500',
  green: 'bg-green-600 hover:bg-green-700 focus:ring-green-500',
}

export default function HomePage() {
  const navigate = useNavigate()
  const attempts = getAttempts()

  function handlePracticeNow(code: SubjectCode) {
    const subjectPapers = papers.filter((p) => p.subject === code && p.type === 'exam')
    if (subjectPapers.length === 0) return

    // Pick least-recently-attempted paper
    const attempted = attempts.filter((a) => subjectPapers.some((p) => p.id === a.paperId))
    const attemptedIds = new Set(attempted.map((a) => a.paperId))
    const unattempted = subjectPapers.filter((p) => !attemptedIds.has(p.id))

    let target
    if (unattempted.length > 0) {
      target = unattempted[0]
    } else {
      // Pick oldest attempt
      const sorted = [...attempted].sort(
        (a, b) => new Date(a.date).getTime() - new Date(b.date).getTime()
      )
      target = subjectPapers.find((p) => p.id === sorted[0]?.paperId) ?? subjectPapers[0]
    }
    navigate(`/practice/${target.id}`)
  }

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100">CAA Exam Practice</h1>
        <p className="mt-2 text-gray-500 dark:text-gray-400 text-lg">
          Practice past papers for the Common Assessment Activities
        </p>
      </div>

      <div className="grid gap-5 sm:grid-cols-3">
        {subjects.map((subj) => {
          const subjectPapers = papers.filter((p) => p.subject === subj.code && p.type === 'exam')
          const total = subjectPapers.length
          const attemptedPapers = attempts.filter((a) =>
            subjectPapers.some((p) => p.id === a.paperId)
          )
          const done = attemptedPapers.length
          const pct = total > 0 ? Math.round((done / total) * 100) : 0
          const lastAttempt = attemptedPapers.sort(
            (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
          )[0]

          return (
            <div
              key={subj.code}
              className={`rounded-2xl border-2 p-5 flex flex-col gap-4 ${bgMap[subj.color]}`}
            >
              <div className="flex items-center gap-3">
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${colorMap[subj.color]} flex items-center justify-center text-2xl shadow-sm`}>
                  {subj.icon}
                </div>
                <div>
                  <h2 className="font-bold text-gray-900 dark:text-gray-100">{subj.name}</h2>
                  <p className="text-sm text-gray-500 dark:text-gray-400">{total} exam papers</p>
                </div>
              </div>

              <div>
                <div className="flex justify-between text-sm mb-1.5">
                  <span className="text-gray-600 dark:text-gray-300">{done} of {total} attempted</span>
                  <span className="font-medium text-gray-700 dark:text-gray-200">{pct}%</span>
                </div>
                <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                  <div
                    className={`${barMap[subj.color]} h-2 rounded-full transition-all`}
                    style={{ width: `${pct}%` }}
                  />
                </div>
                {lastAttempt && (
                  <p className="text-xs text-gray-400 dark:text-gray-500 mt-1.5">
                    Last: {new Date(lastAttempt.date).toLocaleDateString('en-NZ', { day: 'numeric', month: 'short' })}
                  </p>
                )}
              </div>

              <div className="flex gap-2 mt-auto">
                <button
                  onClick={() => navigate(subj.path)}
                  className="flex-1 px-3 py-2 rounded-lg border border-gray-300 dark:border-gray-600 text-sm font-medium text-gray-700 dark:text-gray-200 hover:bg-white dark:hover:bg-gray-800 transition-colors"
                >
                  All papers
                </button>
                <button
                  onClick={() => handlePracticeNow(subj.code)}
                  className={`flex-1 px-3 py-2 rounded-lg text-sm font-medium text-white transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 ${btnMap[subj.color]}`}
                >
                  Practice now
                </button>
              </div>
            </div>
          )
        })}
      </div>

      <div className="mt-8 p-5 rounded-xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800">
        <h3 className="font-semibold text-gray-800 dark:text-gray-200 mb-3">Overall Progress</h3>
        {(() => {
          const allExams = papers.filter((p) => p.type === 'exam')
          const totalAttempted = new Set(
            attempts.filter((a) => allExams.some((p) => p.id === a.paperId)).map((a) => a.paperId)
          ).size
          const total = allExams.length
          return (
            <div className="flex items-center gap-4">
              <div className="text-4xl font-bold text-blue-600 dark:text-blue-400">
                {totalAttempted}
              </div>
              <div className="text-gray-500 dark:text-gray-400">
                of {total} exam papers attempted across all subjects
              </div>
            </div>
          )
        })()}
      </div>
    </div>
  )
}
