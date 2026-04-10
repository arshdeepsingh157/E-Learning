import { Clock3 } from 'lucide-react'
import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import ProgressBar from '../components/common/ProgressBar'
import QuestionComponent from '../components/quiz/QuestionComponent'
import { useAuth } from '../context/AuthContext'
import { useToast } from '../context/ToastContext'
import quizzesData from '../data/quizzes.json'
import { calculateScoreSummary, formatSeconds } from '../utils/quizEngine'
import { saveQuizResult } from '../utils/storage'

const QuizPage = () => {
  const { courseId, quizId } = useParams()
  const navigate = useNavigate()
  const { user } = useAuth()
  const { showToast } = useToast()

  const quiz = useMemo(() => {
    const courseQuizSet = quizzesData.find((item) => item.courseId === courseId)
    return courseQuizSet?.moduleQuizzes.find((item) => item.quizId === quizId) || null
  }, [courseId, quizId])

  const [currentIndex, setCurrentIndex] = useState(0)
  const [answers, setAnswers] = useState({})
  const [secondsLeft, setSecondsLeft] = useState(quiz ? quiz.timeLimitMinutes * 60 : 0)
  const [summary, setSummary] = useState(null)
  const submittedRef = useRef(false)

  useEffect(() => {
    if (!quiz || summary) {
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
  }, [quiz, summary])

  const handleSubmit = useCallback(() => {
    if (!quiz || submittedRef.current) {
      return
    }

    submittedRef.current = true

    const resultSummary = calculateScoreSummary(quiz.questions, answers)
    const resultPayload = {
      ...resultSummary,
      submittedAt: new Date().toISOString(),
      timeSpentSeconds: quiz.timeLimitMinutes * 60 - secondsLeft,
    }

    setSummary(resultPayload)
    saveQuizResult(user.id, courseId, quiz.quizId, resultPayload)
    showToast('Quiz submitted and saved.', 'success')
  }, [answers, courseId, quiz, secondsLeft, showToast, user.id])

  useEffect(() => {
    if (secondsLeft === 0 && !summary && quiz) {
      handleSubmit()
    }
  }, [handleSubmit, quiz, secondsLeft, summary])

  if (!quiz) {
    return (
      <section className="page-shell py-10">
        <div className="glass p-8 text-center">
          <h1 className="text-2xl font-bold">Quiz not found</h1>
          <Link to={`/courses/${courseId}`} className="btn-primary mt-4 inline-flex">
            Back to Course
          </Link>
        </div>
      </section>
    )
  }

  const currentQuestion = quiz.questions[currentIndex]
  const progressValue = ((currentIndex + 1) / quiz.questions.length) * 100

  return (
    <section className="page-shell py-10">
      <div className="mx-auto max-w-4xl space-y-5">
        <div className="glass p-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.15em] text-brand-700">Quiz</p>
              <h1 className="mt-1 text-2xl font-extrabold">{quiz.title}</h1>
            </div>
            <div className="inline-flex items-center gap-2 rounded-full border border-brand-200 bg-brand-50 px-4 py-2 text-sm font-bold text-brand-700">
              <Clock3 size={16} />
              {formatSeconds(secondsLeft)}
            </div>
          </div>

          <div className="mt-4">
            <ProgressBar value={progressValue} label={`Question ${currentIndex + 1} of ${quiz.questions.length}`} />
          </div>
        </div>

        {!summary && (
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
              <div className="flex gap-2">
                {currentIndex < quiz.questions.length - 1 ? (
                  <button
                    type="button"
                    className="btn-primary"
                    onClick={() =>
                      setCurrentIndex((prev) => Math.min(quiz.questions.length - 1, prev + 1))
                    }
                  >
                    Next
                  </button>
                ) : (
                  <button type="button" className="btn-primary" onClick={handleSubmit}>
                    Submit Quiz
                  </button>
                )}
              </div>
            </div>
          </div>
        )}

        {summary && (
          <div className="space-y-5">
            <div className="glass p-5">
              <h2 className="text-2xl font-bold">Quiz Result</h2>
              <p className="mt-2 text-sm text-[color:var(--muted)]">
                Score: {summary.correct}/{summary.total} ({summary.percentage}%)
              </p>
              <ProgressBar value={summary.percentage} label="Your score" tone={summary.percentage >= 70 ? 'success' : 'brand'} />

              <div className="mt-4 flex flex-wrap gap-2">
                <button
                  type="button"
                  className="btn-secondary"
                  onClick={() => {
                    setAnswers({})
                    setCurrentIndex(0)
                    setSummary(null)
                    setSecondsLeft(quiz.timeLimitMinutes * 60)
                    submittedRef.current = false
                  }}
                >
                  Retry Quiz
                </button>
                <button type="button" className="btn-primary" onClick={() => navigate(`/courses/${courseId}`)}>
                  Return to Course
                </button>
              </div>
            </div>

            <div className="glass p-5">
              <h3 className="text-xl font-bold">Answer Review</h3>
              <div className="mt-4 space-y-5">
                {quiz.questions.map((question, index) => (
                  <div key={question.id} className="rounded-xl border border-[color:var(--border)] p-4">
                    <p className="mb-3 text-xs font-semibold uppercase tracking-[0.14em] text-brand-700">
                      Question {index + 1}
                    </p>
                    <QuestionComponent
                      question={question}
                      selectedAnswer={answers[question.id]}
                      onChange={() => {}}
                      showResult
                      disabled
                    />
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

export default QuizPage
