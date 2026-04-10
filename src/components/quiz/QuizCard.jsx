import { Link } from 'react-router-dom'
import ProgressBar from '../common/ProgressBar'

const QuizCard = ({ courseId, quiz, attempts = [] }) => {
  const latestAttempt = attempts.at(-1)

  return (
    <article className="rounded-xl border border-[color:var(--border)] bg-white/70 p-4 dark:bg-slate-900/60">
      <div className="mb-2 flex items-center justify-between gap-2">
        <h4 className="font-semibold">{quiz.title}</h4>
        <span className="text-xs font-semibold text-[color:var(--muted)]">
          {quiz.timeLimitMinutes} min
        </span>
      </div>

      <p className="text-xs text-[color:var(--muted)]">{quiz.questions.length} questions</p>

      {latestAttempt ? (
        <div className="mt-3 space-y-2">
          <ProgressBar value={latestAttempt.percentage} label="Latest score" />
          <p className="text-xs text-[color:var(--muted)]">
            Attempted on {new Date(latestAttempt.submittedAt).toLocaleDateString()}
          </p>
        </div>
      ) : (
        <p className="mt-3 text-xs text-[color:var(--muted)]">No attempts yet.</p>
      )}

      <Link to={`/courses/${courseId}/quiz/${quiz.quizId}`} className="btn-secondary mt-4 w-full">
        {latestAttempt ? 'Retake Quiz' : 'Start Quiz'}
      </Link>
    </article>
  )
}

export default QuizCard
