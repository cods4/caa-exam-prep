import { useParams, useNavigate } from 'react-router-dom'
import { papers } from '../data/papers'
import { getAttempts } from '../storage'
import RatingBadge from '../components/RatingBadge'
import type { SubjectCode } from '../data/papers'

const subjectInfo: Record<string, { name: string; icon: string }> = {
  '32403': { name: 'Literacy Reading', icon: '📖' },
  '32405': { name: 'Literacy Writing', icon: '✏️' },
  '32406': { name: 'Numeracy', icon: '🔢' },
}

const typeLabels: Record<string, string> = {
  exam: 'Exam Paper',
  schedule: 'Answer Schedule',
  report: 'Assessment Report',
  exemplar: 'Exemplars',
  specs: 'Specifications',
}

const typeBadgeColor: Record<string, string> = {
  exam: 'bg-blue-100 dark:bg-blue-900/50 text-blue-700 dark:text-blue-300',
  schedule: 'bg-amber-100 dark:bg-amber-900/50 text-amber-700 dark:text-amber-300',
  report: 'bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400',
  exemplar: 'bg-teal-100 dark:bg-teal-900/50 text-teal-700 dark:text-teal-300',
  specs: 'bg-indigo-100 dark:bg-indigo-900/50 text-indigo-700 dark:text-indigo-300',
}

export default function SubjectPage() {
  const { subjectCode } = useParams<{ subjectCode: SubjectCode }>()
  const navigate = useNavigate()
  const attempts = getAttempts()
  const info = subjectCode ? subjectInfo[subjectCode] : null

  if (!subjectCode || !info) {
    return <div className="text-gray-500">Subject not found.</div>
  }

  const subjectPapers = papers.filter((p) => p.subject === subjectCode)

  // Group by year, descending
  const years = [...new Set(subjectPapers.map((p) => p.year))].sort((a, b) => b - a)

  return (
    <div>
      <div className="mb-6 flex items-center gap-3">
        <span className="text-3xl">{info.icon}</span>
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-gray-100">{info.name}</h1>
          <p className="text-gray-500 dark:text-gray-400 text-sm">
            {subjectPapers.filter((p) => p.type === 'exam').length} exam papers across {years.length} years
          </p>
        </div>
      </div>

      <div className="space-y-6">
        {years.map((year) => {
          const yearPapers = subjectPapers
            .filter((p) => p.year === year)
            .sort((a, b) => {
              // Exams first, then schedules, then rest
              const order = { exam: 0, schedule: 1, exemplar: 2, specs: 3, report: 4 }
              return (order[a.type] ?? 5) - (order[b.type] ?? 5)
            })

          return (
            <div key={year} className="bg-white dark:bg-gray-900 rounded-xl border border-gray-200 dark:border-gray-800 overflow-hidden">
              <div className="px-5 py-3 bg-gray-50 dark:bg-gray-800/50 border-b border-gray-200 dark:border-gray-800">
                <h2 className="font-semibold text-gray-700 dark:text-gray-300">{year}</h2>
              </div>
              <div className="divide-y divide-gray-100 dark:divide-gray-800">
                {yearPapers.map((paper) => {
                  const attempt = attempts.find((a) => a.paperId === paper.id)
                  const isExam = paper.type === 'exam'

                  return (
                    <div key={paper.id} className="flex items-center gap-4 px-5 py-3.5">
                      <div className="flex-1 min-w-0">
                        <div className="flex flex-wrap items-center gap-2 mb-1">
                          <span className="font-medium text-gray-900 dark:text-gray-100 text-sm">{paper.label}</span>
                          <span className={`px-1.5 py-0.5 rounded text-xs font-medium ${typeBadgeColor[paper.type]}`}>
                            {typeLabels[paper.type] ?? paper.type}
                          </span>
                        </div>
                        {attempt && (
                          <div className="flex items-center gap-2 text-xs text-gray-400 dark:text-gray-500">
                            <span>{new Date(attempt.date).toLocaleDateString('en-NZ', { day: 'numeric', month: 'short', year: 'numeric' })}</span>
                            <span>·</span>
                            <RatingBadge rating={attempt.rating} />
                          </div>
                        )}
                      </div>
                      <div className="shrink-0 flex items-center gap-2">
                        {isExam ? (
                          <>
                            {paper.hasQuiz && (
                              <button
                                onClick={() => navigate(`/quiz/${paper.id}`)}
                                className="px-3 py-2 rounded-lg bg-purple-600 hover:bg-purple-700 text-white text-sm font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-purple-500 focus:ring-offset-2"
                              >
                                🧠 Quiz
                              </button>
                            )}
                            <button
                              onClick={() => navigate(`/practice/${paper.id}`)}
                              className="px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
                            >
                              {attempt ? 'Retry' : 'Practice'}
                            </button>
                          </>
                        ) : (
                          <a
                            href={paper.path}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 text-sm font-medium hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors inline-block"
                          >
                            View
                          </a>
                        )}
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
