import { AlertCircle, CheckCircle2, Clock3 } from 'lucide-react'
import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import ProgressBar from '../components/common/ProgressBar'
import QuestionComponent from '../components/quiz/QuestionComponent'
import { useAuth } from '../context/AuthContext'
import { useToast } from '../context/ToastContext'
import testsData from '../data/tests.json'
import {
  calculateScoreSummary,
  formatSeconds,
  getWeakAreas,
} from '../utils/quizEngine'
import { getTestAttemptsByCourse, saveTestAttempt } from '../utils/storage'

const TestPage = () => {
  const { courseId } = useParams()
  const navigate = useNavigate()
  const { user } = useAuth()
  const { showToast } = useToast()

  const test = useMemo(
    () => testsData.find((item) => item.courseId === courseId) || null,
    [courseId],
  )

  const [currentIndex, setCurrentIndex] = useState(0)
  const [answers, setAnswers] = useState({})
  const [secondsLeft, setSecondsLeft] = useState(test ? test.timeLimitMinutes * 60 : 0)
  const [result, setResult] = useState(null)
  const [attempts, setAttempts] = useState(() =>
    getTestAttemptsByCourse(user.id, courseId),
  )
  const submittedRef = useRef(false)

  useEffect(() => {
    if (!test || result) {
      return
    }

    const timer = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          window.clearInterval(timer)
          return 0
        }

        return prev - 1
      })
    }, 1000)

    return () => window.clearInterval(timer)
  }, [test, result])

  const submitTest = useCallback(() => {
    if (!test || submittedRef.current) {
      return
    }

    submittedRef.current = true

    const summary = calculateScoreSummary(test.questions, answers)
    const passed = summary.percentage >= test.passingScore
    const weakAreas = getWeakAreas(summary.detailedResults)

    const attemptPayload = {
      ...summary,
      passed,
      weakAreas,
      submittedAt: new Date().toISOString(),
      timeSpentSeconds: test.timeLimitMinutes * 60 - secondsLeft,
    }

    saveTestAttempt(user.id, courseId, attemptPayload)
    setAttempts((prev) => [...prev, attemptPayload])
    setResult(attemptPayload)
    showToast(passed ? 'You passed the final test.' : 'Test submitted. Review weak areas and retry.', passed ? 'success' : 'info')
  }, [answers, courseId, secondsLeft, showToast, test, user.id])

  useEffect(() => {
    if (secondsLeft === 0 && !result && test) {
      submitTest()
    }
  }, [result, secondsLeft, submitTest, test])

  if (!test) {
    return (
      <section className="page-shell py-10">
        <div className="glass p-8 text-center">
          <h1 className="text-2xl font-bold">Final test is not available for this course yet.</h1>
          <Link to={`/courses/${courseId}`} className="btn-primary mt-4 inline-flex">
            Back to Course
          </Link>
        </div>
      </section>
    )
  }

  const currentQuestion = test.questions[currentIndex]
  const progressValue = ((currentIndex + 1) / test.questions.length) * 100

  return (
    <section className="page-shell py-10">
      <div className="mx-auto max-w-4xl space-y-5">
        <div className="glass p-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.15em] text-brand-700">Final Assessment</p>
              <h1 className="mt-1 text-2xl font-extrabold">{test.title}</h1>
              <p className="mt-1 text-sm text-[color:var(--muted)]">Passing score: {test.passingScore}%</p>
            </div>
            <div className="inline-flex items-center gap-2 rounded-full border border-brand-200 bg-brand-50 px-4 py-2 text-sm font-bold text-brand-700">
              <Clock3 size={16} /> {formatSeconds(secondsLeft)}
            </div>
          </div>
          <div className="mt-4">
            <ProgressBar value={progressValue} label={`Question ${currentIndex + 1} of ${test.questions.length}`} />
          </div>
        </div>

        {!result && (
          <div className="glass p-5">
            <QuestionComponent
              question={currentQuestion}
              selectedAnswer={answers[currentQuestion.id]}
              onChange={(value) =>
                setAnswers((prev) => ({
                  ...prev,
                  [currentQuestion.id]: value,
                }))
              }
            />

            <div className="mt-6 flex flex-wrap justify-between gap-2">
              <button
                type="button"
                className="btn-secondary"
                onClick={() => setCurrentIndex((prev) => Math.max(0, prev - 1))}
                disabled={currentIndex === 0}
              >
                Previous
              </button>
              {currentIndex < test.questions.length - 1 ? (
                <button
                  type="button"
                  className="btn-primary"
                  onClick={() =>
                    setCurrentIndex((prev) => Math.min(test.questions.length - 1, prev + 1))
                  }
                >
                  Next
                </button>
              ) : (
                <button type="button" className="btn-primary" onClick={submitTest}>
                  Submit Test
                </button>
              )}
            </div>
          </div>
        )}

        {result && (
          <div className="space-y-5">
            <div className="glass p-5">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h2 className="text-2xl font-bold">Result Summary</h2>
                  <p className="mt-2 text-sm text-[color:var(--muted)]">
                    Score: {result.correct}/{result.total} ({result.percentage}%)
                  </p>
                </div>
                <div
                  className={`inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-bold ${
                    result.passed
                      ? 'bg-emerald-100 text-emerald-700'
                      : 'bg-rose-100 text-rose-700'
                  }`}
                >
                  {result.passed ? <CheckCircle2 size={14} /> : <AlertCircle size={14} />}
                  {result.passed ? 'Passed' : 'Not Passed'}
                </div>
              </div>

              <div className="mt-4">
                <ProgressBar value={result.percentage} label="Final score" tone={result.passed ? 'success' : 'brand'} />
              </div>

              <div className="mt-4 flex flex-wrap gap-2">
                {!result.passed && (
                  <button
                    type="button"
                    className="btn-secondary"
                    onClick={() => {
                      setCurrentIndex(0)
                      setAnswers({})
                      setResult(null)
                      setSecondsLeft(test.timeLimitMinutes * 60)
                      submittedRef.current = false
                    }}
                  >
                    Retry Test
                  </button>
                )}
                {result.passed && (
                  <button
                    type="button"
                    className="btn-primary"
                    onClick={() => navigate(`/courses/${courseId}/certificate`)}
                  >
                    Continue to Certificate
                  </button>
                )}
              </div>
            </div>

            <div className="glass p-5">
              <h3 className="text-xl font-bold">Weak Areas</h3>
              {result.weakAreas.length === 0 ? (
                <p className="mt-2 text-sm text-emerald-700">No weak areas detected. Excellent work.</p>
              ) : (
                <div className="mt-3 space-y-2">
                  {result.weakAreas.map((area) => (
                    <div
                      key={area.topic}
                      className="flex items-center justify-between rounded-lg border border-[color:var(--border)] px-3 py-2"
                    >
                      <p className="text-sm font-semibold">{area.topic}</p>
                      <p className="text-xs font-semibold text-rose-700">{area.mistakes} mistakes</p>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="glass p-5">
              <h3 className="text-xl font-bold">Attempt History</h3>
              <div className="mt-3 space-y-2">
                {attempts.map((attempt, index) => (
                  <div
                    key={`${attempt.submittedAt}_${index}`}
                    className="flex items-center justify-between rounded-lg border border-[color:var(--border)] px-3 py-2"
                  >
                    <p className="text-sm font-semibold">
                      Attempt {index + 1} • {new Date(attempt.submittedAt).toLocaleString()}
                    </p>
                    <p className="text-sm font-bold">{attempt.percentage}%</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  )
}

export default TestPage
