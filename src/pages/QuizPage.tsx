import { useState, useMemo } from 'react'
import { useParams, useNavigate, Link } from 'react-router-dom'
import { papers } from '../data/papers'
import { getQuizData } from '../data/quizLoader'
import type { QuizQuestion, QuizPassage } from '../data/quizLoader'

// ─── helpers ───────────────────────────────────────────────────────────────

function normalise(s: string) {
  return s.trim().toLowerCase().replace(/\s+/g, ' ')
}

function isCorrect(q: QuizQuestion, answer: string): boolean {
  if (!answer.trim()) return false
  const a = normalise(answer)
  if (q.correctAnswer && normalise(q.correctAnswer) === a) return true
  if (q.acceptableAnswers) {
    return q.acceptableAnswers.some((acc) => normalise(acc) === a)
  }
  return false
}

// ─── sub-components ────────────────────────────────────────────────────────

function PassagePanel({ passage }: { passage: QuizPassage }) {
  return (
    <div className="h-full overflow-y-auto p-5 bg-amber-50 dark:bg-amber-900/10 border-r border-amber-200 dark:border-amber-800">
      <h3 className="font-bold text-amber-800 dark:text-amber-300 text-sm uppercase tracking-wide mb-3">
        📄 {passage.title}
      </h3>
      <div className="text-sm text-gray-800 dark:text-gray-200 whitespace-pre-wrap leading-relaxed">
        {passage.text}
      </div>
    </div>
  )
}

function PdfPanel({ pdfPath, hint }: { pdfPath: string; hint?: string | null }) {
  return (
    <div className="h-full flex flex-col bg-gray-50 dark:bg-gray-900 border-r border-gray-200 dark:border-gray-800">
      {hint && (
        <div className="px-4 py-2 bg-blue-50 dark:bg-blue-900/20 border-b border-blue-200 dark:border-blue-800 text-xs text-blue-700 dark:text-blue-300">
          💡 {hint}
        </div>
      )}
      <iframe
        src={pdfPath}
        className="flex-1 w-full"
        title="Exam paper"
      />
    </div>
  )
}

// ─── results screen ────────────────────────────────────────────────────────

interface ResultsProps {
  questions: QuizQuestion[]
  answers: Record<string, string>
  onRetry: () => void
  onHome: () => void
  subjectName: string
  label: string
}

function ResultsScreen({ questions, answers, onRetry, onHome, subjectName, label }: ResultsProps) {
  const [expanded, setExpanded] = useState<string | null>(null)

  const gradeable = questions.filter(
    (q) => q.type === 'multiple-choice' || q.type === 'numeric'
  )
  const correct = gradeable.filter((q) => isCorrect(q, answers[q.id] ?? ''))
  const score = correct.length
  const total = gradeable.length
  const pct = total > 0 ? Math.round((score / total) * 100) : null

  const scoreEmoji =
    pct === null ? '📝' : pct >= 80 ? '🏆' : pct >= 60 ? '👍' : pct >= 40 ? '💪' : '📚'

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950 text-gray-900 dark:text-gray-100">
      {/* Header */}
      <header className="bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-800 px-4 py-3 flex items-center gap-3">
        <button
          onClick={onHome}
          className="text-gray-500 hover:text-gray-800 dark:hover:text-gray-100 text-sm flex items-center gap-1"
        >
          ← Back
        </button>
        <div className="flex-1 min-w-0">
          <div className="text-xs text-gray-400 uppercase tracking-wide">{subjectName}</div>
          <div className="font-semibold text-sm truncate">{label} — Results</div>
        </div>
      </header>

      <div className="max-w-2xl mx-auto px-4 py-8">
        {/* Score card */}
        <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-800 p-8 text-center mb-6">
          <div className="text-5xl mb-3">{scoreEmoji}</div>
          {pct !== null ? (
            <>
              <div className="text-4xl font-bold mb-1">
                {score} / {total}
              </div>
              <div className="text-gray-500 dark:text-gray-400 text-lg mb-1">{pct}%</div>
            </>
          ) : (
            <div className="text-2xl font-bold mb-1">Written tasks submitted</div>
          )}
          <p className="text-gray-400 dark:text-gray-500 text-sm mt-2">
            {questions.filter((q) => q.type === 'written').length > 0 &&
              'Written tasks are self-marked — see criteria below.'}
          </p>
        </div>

        {/* Per-question breakdown */}
        <div className="space-y-3">
          {questions.map((q) => {
            const userAnswer = answers[q.id] ?? ''
            const answered = userAnswer.trim() !== ''
            const isWritten = q.type === 'written'
            const correct = !isWritten && answered && isCorrect(q, userAnswer)
            const wrong = !isWritten && answered && !isCorrect(q, userAnswer)
            const isOpen = expanded === q.id

            const borderColor = isWritten
              ? 'border-purple-200 dark:border-purple-800'
              : correct
              ? 'border-green-200 dark:border-green-800'
              : wrong
              ? 'border-red-200 dark:border-red-800'
              : 'border-gray-200 dark:border-gray-700'

            const bgColor = isWritten
              ? 'bg-purple-50 dark:bg-purple-900/10'
              : correct
              ? 'bg-green-50 dark:bg-green-900/10'
              : wrong
              ? 'bg-red-50 dark:bg-red-900/10'
              : 'bg-gray-50 dark:bg-gray-900'

            return (
              <div
                key={q.id}
                className={`rounded-xl border ${borderColor} ${bgColor} overflow-hidden`}
              >
                <button
                  className="w-full flex items-start gap-3 p-4 text-left"
                  onClick={() => setExpanded(isOpen ? null : q.id)}
                >
                  <span className="text-lg mt-0.5 shrink-0">
                    {isWritten ? '📝' : correct ? '✅' : wrong ? '❌' : '⬜'}
                  </span>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="font-semibold text-sm">Q{q.number}</span>
                      <span className="text-xs text-gray-400 dark:text-gray-500 uppercase">
                        {q.type}
                      </span>
                      {q.marks && (
                        <span className="text-xs text-gray-400">
                          {q.marks} mark{q.marks !== 1 ? 's' : ''}
                        </span>
                      )}
                    </div>
                    <p className="text-sm text-gray-600 dark:text-gray-400 mt-0.5 line-clamp-2">
                      {q.text.slice(0, 120)}
                      {q.text.length > 120 ? '…' : ''}
                    </p>
                  </div>
                  <span className="text-gray-400 text-xs shrink-0 mt-1">
                    {isOpen ? '▲' : '▼'}
                  </span>
                </button>

                {isOpen && (
                  <div className="px-4 pb-4 border-t border-gray-200 dark:border-gray-700 pt-3 space-y-3">
                    {/* Full question text */}
                    <p className="text-sm text-gray-800 dark:text-gray-200 whitespace-pre-wrap">{q.text}</p>

                    {/* User's answer */}
                    {answered && (
                      <div className="rounded-lg bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 px-3 py-2">
                        <div className="text-xs text-gray-400 dark:text-gray-500 mb-1">Your answer</div>
                        <div className="text-sm font-medium text-gray-900 dark:text-gray-100">
                          {userAnswer}
                        </div>
                      </div>
                    )}
                    {!answered && (
                      <div className="text-xs text-gray-400 italic">Not answered</div>
                    )}

                    {/* Correct answer (for MC/numeric) */}
                    {!isWritten && (q.correctAnswer || q.acceptableAnswers?.length) && (
                      <div className="rounded-lg bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 px-3 py-2">
                        <div className="text-xs text-green-600 dark:text-green-400 mb-1">Correct answer</div>
                        <div className="text-sm font-medium text-green-800 dark:text-green-300">
                          {q.correctAnswer}
                          {q.acceptableAnswers && q.acceptableAnswers.length > 1 && (
                            <span className="text-xs font-normal ml-2 text-green-600 dark:text-green-400">
                              (also: {q.acceptableAnswers.filter(a => a !== q.correctAnswer).join(', ')})
                            </span>
                          )}
                        </div>
                      </div>
                    )}

                    {/* MC options with highlight */}
                    {q.type === 'multiple-choice' && q.options && (
                      <div className="space-y-1.5">
                        {q.options.map((opt) => {
                          const isUserChoice = opt.label === userAnswer
                          const isCorrectOpt = opt.label === q.correctAnswer
                          return (
                            <div
                              key={opt.label}
                              className={`flex items-center gap-2 px-3 py-2 rounded-lg text-sm ${
                                isCorrectOpt
                                  ? 'bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-200 font-medium'
                                  : isUserChoice && !isCorrectOpt
                                  ? 'bg-red-100 dark:bg-red-900/30 text-red-800 dark:text-red-200'
                                  : 'bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400'
                              }`}
                            >
                              <span className="font-bold w-5 shrink-0">{opt.label}</span>
                              <span>{opt.text}</span>
                              {isCorrectOpt && <span className="ml-auto">✓</span>}
                              {isUserChoice && !isCorrectOpt && <span className="ml-auto">✗</span>}
                            </div>
                          )
                        })}
                      </div>
                    )}

                    {/* Marking criteria */}
                    {q.markingCriteria && (
                      <div className="rounded-lg bg-purple-50 dark:bg-purple-900/20 border border-purple-200 dark:border-purple-800 px-3 py-2">
                        <div className="text-xs text-purple-600 dark:text-purple-400 mb-2 font-medium">
                          📋 Marking Criteria
                        </div>
                        {Array.isArray(q.markingCriteria) ? (
                          <ul className="space-y-1">
                            {(q.markingCriteria as string[]).map((c, i) => (
                              <li key={i} className="text-sm text-purple-800 dark:text-purple-200 flex gap-2">
                                <span className="shrink-0 text-purple-400">•</span>
                                <span>{c}</span>
                              </li>
                            ))}
                          </ul>
                        ) : (
                          <p className="text-sm text-purple-800 dark:text-purple-200">{q.markingCriteria as string}</p>
                        )}
                        {q.wordLimit && (
                          <p className="text-xs text-purple-500 dark:text-purple-400 mt-1.5">
                            Word limit: {q.wordLimit} words
                          </p>
                        )}
                      </div>
                    )}
                  </div>
                )}
              </div>
            )
          })}
        </div>

        {/* Actions */}
        <div className="flex gap-3 mt-8">
          <button
            onClick={onRetry}
            className="flex-1 px-4 py-3 rounded-xl border border-gray-300 dark:border-gray-600 text-sm font-medium hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
          >
            🔁 Try Again
          </button>
          <button
            onClick={onHome}
            className="flex-1 px-4 py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium transition-colors"
          >
            ← Back
          </button>
        </div>
      </div>
    </div>
  )
}

// ─── main quiz page ─────────────────────────────────────────────────────────

export default function QuizPage() {
  const { paperId } = useParams<{ paperId: string }>()
  const navigate = useNavigate()

  const paper = useMemo(() => papers.find((p) => p.id === paperId), [paperId])
  const quizData = useMemo(
    () => (paper?.quizId ? getQuizData(paper.quizId) : null),
    [paper]
  )

  const [currentIndex, setCurrentIndex] = useState(0)
  const [answers, setAnswers] = useState<Record<string, string>>({})
  const [submitted, setSubmitted] = useState(false)
  const [key, setKey] = useState(0) // for retry

  if (!paper || !quizData) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-950 flex items-center justify-center">
        <div className="text-center">
          <p className="text-gray-500 dark:text-gray-400 mb-4">Quiz not found.</p>
          <Link to="/" className="text-blue-600 dark:text-blue-400 hover:underline">
            ← Back to home
          </Link>
        </div>
      </div>
    )
  }

  const questions = quizData.questions
  const q = questions[currentIndex]
  const totalQ = questions.length
  const currentAnswer = answers[q.id] ?? ''

  // Passage lookup
  const passage: QuizPassage | null = q.passageId && quizData.passages
    ? quizData.passages.find((p) => p.id === q.passageId) ?? null
    : null

  const hasRightPanel = passage !== null || q.requiresDiagram

  const handleAnswer = (value: string) => {
    setAnswers((prev) => ({ ...prev, [q.id]: value }))
  }

  const handleRetry = () => {
    setAnswers({})
    setCurrentIndex(0)
    setSubmitted(false)
    setKey((k) => k + 1)
  }

  const answeredCount = questions.filter((qn) => (answers[qn.id] ?? '').trim() !== '').length

  if (submitted) {
    return (
      <ResultsScreen
        key={key}
        questions={questions}
        answers={answers}
        onRetry={handleRetry}
        onHome={() => navigate(-1)}
        subjectName={paper.subjectName}
        label={paper.label}
      />
    )
  }

  return (
    <div className="min-h-screen flex flex-col bg-gray-100 dark:bg-gray-950 text-gray-900 dark:text-gray-100">
      {/* Header */}
      <header className="bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-800 px-4 py-3 flex items-center gap-4 flex-shrink-0">
        <button
          onClick={() => navigate(-1)}
          className="text-gray-500 hover:text-gray-800 dark:hover:text-gray-100 text-sm flex items-center gap-1 shrink-0"
        >
          ← Back
        </button>
        <div className="flex-1 min-w-0">
          <div className="text-xs text-gray-400 uppercase tracking-wide">{paper.subjectName}</div>
          <div className="font-semibold text-sm truncate">{paper.label} — Quiz Mode</div>
        </div>
        <div className="text-sm text-gray-500 dark:text-gray-400 shrink-0">
          {answeredCount}/{totalQ} answered
        </div>
      </header>

      {/* Progress bar */}
      <div className="w-full h-1 bg-gray-200 dark:bg-gray-800 flex-shrink-0">
        <div
          className="h-full bg-blue-500 transition-all duration-300"
          style={{ width: `${((currentIndex + 1) / totalQ) * 100}%` }}
        />
      </div>

      {/* Main content */}
      <div
        key={key}
        className={`flex-1 flex overflow-hidden ${
          hasRightPanel ? 'flex-row' : 'flex-col items-center'
        }`}
      >
        {/* Left: question panel */}
        <div
          className={`flex flex-col overflow-y-auto ${
            hasRightPanel
              ? 'w-full md:w-1/2 lg:w-2/5'
              : 'w-full max-w-2xl'
          } bg-white dark:bg-gray-900 border-b md:border-b-0 border-gray-200 dark:border-gray-800`}
        >
          <div className="flex-1 p-5">
            {/* Question number + type */}
            <div className="flex items-center gap-2 mb-3">
              <span className="px-2 py-0.5 rounded bg-blue-100 dark:bg-blue-900/40 text-blue-700 dark:text-blue-300 text-xs font-bold">
                Q {q.number}
              </span>
              <span className="text-xs text-gray-400 uppercase tracking-wide">{q.type}</span>
              {q.marks && (
                <span className="text-xs text-gray-400">
                  · {q.marks} mark{q.marks !== 1 ? 's' : ''}
                </span>
              )}
              <span className="ml-auto text-xs text-gray-400">
                {currentIndex + 1} / {totalQ}
              </span>
            </div>

            {/* Question text */}
            <p className="text-gray-900 dark:text-gray-100 text-sm leading-relaxed mb-5 whitespace-pre-wrap">
              {q.text}
            </p>

            {/* Answer area */}
            {q.type === 'multiple-choice' && q.options && (
              <div className="space-y-2.5">
                {q.options.map((opt) => (
                  <button
                    key={opt.label}
                    onClick={() => handleAnswer(opt.label)}
                    className={`w-full flex items-start gap-3 px-4 py-3.5 rounded-xl border-2 text-left transition-all active:scale-[0.98] ${
                      currentAnswer === opt.label
                        ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/30 text-blue-900 dark:text-blue-100'
                        : 'border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 hover:border-gray-300 dark:hover:border-gray-600 text-gray-800 dark:text-gray-200'
                    }`}
                  >
                    <span
                      className={`shrink-0 w-7 h-7 rounded-full flex items-center justify-center text-sm font-bold ${
                        currentAnswer === opt.label
                          ? 'bg-blue-500 text-white'
                          : 'bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300'
                      }`}
                    >
                      {opt.label}
                    </span>
                    <span className="text-sm pt-0.5">{opt.text}</span>
                  </button>
                ))}
              </div>
            )}

            {q.type === 'numeric' && (
              <div>
                <label className="block text-xs text-gray-500 dark:text-gray-400 mb-1.5">
                  Your answer
                </label>
                <input
                  type="text"
                  inputMode="decimal"
                  value={currentAnswer}
                  onChange={(e) => handleAnswer(e.target.value)}
                  placeholder="Type your answer…"
                  className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 text-base focus:outline-none focus:border-blue-500 transition-colors"
                />
              </div>
            )}

            {q.type === 'written' && (
              <div>
                <div className="flex items-center gap-2 mb-1.5">
                  <label className="text-xs text-gray-500 dark:text-gray-400">Your response</label>
                  {q.wordLimit && (
                    <span className="text-xs text-purple-500 dark:text-purple-400 ml-auto">
                      {q.wordLimit} words
                    </span>
                  )}
                </div>
                <textarea
                  value={currentAnswer}
                  onChange={(e) => handleAnswer(e.target.value)}
                  placeholder="Write your response here…"
                  rows={8}
                  className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 text-sm leading-relaxed focus:outline-none focus:border-blue-500 transition-colors resize-y"
                />
                {currentAnswer && (
                  <p className="text-xs text-gray-400 mt-1 text-right">
                    ~{currentAnswer.trim().split(/\s+/).filter(Boolean).length} words
                  </p>
                )}
              </div>
            )}
          </div>

          {/* Navigation */}
          <div className="flex items-center gap-3 px-5 py-4 border-t border-gray-100 dark:border-gray-800 flex-shrink-0">
            <button
              onClick={() => setCurrentIndex((i) => Math.max(0, i - 1))}
              disabled={currentIndex === 0}
              className="px-4 py-2.5 rounded-xl border border-gray-300 dark:border-gray-600 text-sm font-medium disabled:opacity-40 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
            >
              ← Prev
            </button>

            {/* Question dots */}
            <div className="flex-1 flex justify-center gap-1 flex-wrap">
              {questions.map((qn, i) => {
                const isAnswered = (answers[qn.id] ?? '').trim() !== ''
                const isCurrent = i === currentIndex
                return (
                  <button
                    key={qn.id}
                    onClick={() => setCurrentIndex(i)}
                    className={`w-6 h-6 rounded-full text-xs font-medium transition-all ${
                      isCurrent
                        ? 'bg-blue-600 text-white scale-110'
                        : isAnswered
                        ? 'bg-green-400 dark:bg-green-600 text-white'
                        : 'bg-gray-200 dark:bg-gray-700 text-gray-500 dark:text-gray-400'
                    }`}
                    title={`Question ${i + 1}`}
                  >
                    {i + 1}
                  </button>
                )
              })}
            </div>

            {currentIndex < totalQ - 1 ? (
              <button
                onClick={() => setCurrentIndex((i) => i + 1)}
                className="px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium transition-colors"
              >
                Next →
              </button>
            ) : (
              <button
                onClick={() => setSubmitted(true)}
                className="px-4 py-2.5 rounded-xl bg-green-600 hover:bg-green-700 text-white text-sm font-medium transition-colors"
              >
                Submit ✓
              </button>
            )}
          </div>
        </div>

        {/* Right: passage or PDF */}
        {hasRightPanel && (
          <div className="hidden md:block flex-1 overflow-hidden">
            {passage ? (
              <PassagePanel passage={passage} />
            ) : q.requiresDiagram ? (
              <PdfPanel pdfPath={quizData.examPdfPath} hint={q.diagramHint} />
            ) : null}
          </div>
        )}

        {/* Mobile: passage shown below question (if passage) */}
        {passage && (
          <div className="md:hidden border-t border-amber-200 dark:border-amber-800 max-h-64 overflow-y-auto">
            <PassagePanel passage={passage} />
          </div>
        )}
      </div>
    </div>
  )
}
