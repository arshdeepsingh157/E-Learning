import { CheckCircle2, XCircle } from 'lucide-react'
import { isAnswerCorrect, normalizeAnswer } from '../../utils/quizEngine'

const QuestionComponent = ({
  question,
  selectedAnswer,
  onChange,
  showResult = false,
  disabled = false,
}) => {
  const selected = normalizeAnswer(selectedAnswer)

  const toggleMulti = (optionId) => {
    if (disabled) {
      return
    }

    const next = selected.includes(optionId)
      ? selected.filter((item) => item !== optionId)
      : [...selected, optionId]

    onChange(next)
  }

  const pickSingle = (optionId) => {
    if (disabled) {
      return
    }

    onChange([optionId])
  }

  const isCurrentCorrect = selected.length > 0 && isAnswerCorrect(question, selected)

  return (
    <div className="space-y-4">
      <div>
        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-brand-700">
          {question.type === 'multi' ? 'Multiple Select' : 'Multiple Choice'}
        </p>
        <h2 className="mt-1 text-xl font-bold">{question.prompt}</h2>
      </div>

      <div className="space-y-2">
        {question.options.map((option) => {
          const checked = selected.includes(option.id)
          const shouldHighlightCorrect = showResult && question.correctAnswers.includes(option.id)
          const shouldHighlightWrong =
            showResult && checked && !question.correctAnswers.includes(option.id)

          return (
            <label
              key={option.id}
              className={`flex cursor-pointer items-start gap-3 rounded-xl border px-3 py-3 transition ${
                shouldHighlightCorrect
                  ? 'border-emerald-300 bg-emerald-50 text-emerald-900'
                  : shouldHighlightWrong
                    ? 'border-rose-300 bg-rose-50 text-rose-900'
                    : 'border-[color:var(--border)] bg-white/70 dark:bg-slate-900/60'
              }`}
            >
              <input
                type={question.type === 'multi' ? 'checkbox' : 'radio'}
                name={question.id}
                checked={checked}
                disabled={disabled}
                onChange={() =>
                  question.type === 'multi'
                    ? toggleMulti(option.id)
                    : pickSingle(option.id)
                }
                className="mt-1"
              />
              <span className="text-sm font-medium">{option.text}</span>
            </label>
          )
        })}
      </div>

      {!showResult && selected.length > 0 && (
        <p
          className={`inline-flex items-center gap-1 text-sm font-semibold ${
            isCurrentCorrect ? 'text-emerald-600' : 'text-rose-600'
          }`}
        >
          {isCurrentCorrect ? <CheckCircle2 size={16} /> : <XCircle size={16} />}
          {isCurrentCorrect ? 'Current answer looks correct.' : 'Current answer is not correct yet.'}
        </p>
      )}
    </div>
  )
}

export default QuestionComponent
