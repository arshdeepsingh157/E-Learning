export const normalizeAnswer = (value) => {
  if (!value) {
    return []
  }

  return Array.isArray(value) ? value : [value]
}

export const isAnswerCorrect = (question, selectedAnswer) => {
  const selected = normalizeAnswer(selectedAnswer).sort()
  const expected = [...question.correctAnswers].sort()

  if (selected.length !== expected.length) {
    return false
  }

  return selected.every((answer, index) => answer === expected[index])
}

export const calculateScoreSummary = (questions, answersMap) => {
  const total = questions.length
  let correct = 0

  const detailedResults = questions.map((question) => {
    const selected = normalizeAnswer(answersMap[question.id])
    const isCorrect = isAnswerCorrect(question, selected)

    if (isCorrect) {
      correct += 1
    }

    return {
      questionId: question.id,
      topic: question.topic || 'General',
      type: question.type,
      selected,
      correctAnswers: question.correctAnswers,
      isCorrect,
      prompt: question.prompt,
    }
  })

  return {
    total,
    correct,
    incorrect: total - correct,
    percentage: total === 0 ? 0 : Math.round((correct / total) * 100),
    detailedResults,
  }
}

export const getWeakAreas = (detailedResults) => {
  const weakMap = detailedResults.reduce((acc, result) => {
    if (result.isCorrect) {
      return acc
    }

    const topic = result.topic || 'General'
    acc[topic] = (acc[topic] || 0) + 1
    return acc
  }, {})

  return Object.entries(weakMap)
    .sort(([, a], [, b]) => b - a)
    .map(([topic, mistakes]) => ({ topic, mistakes }))
}

export const formatSeconds = (seconds) => {
  const safeSeconds = Math.max(0, seconds)
  const mins = Math.floor(safeSeconds / 60)
  const secs = safeSeconds % 60
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`
}

export const getAssessmentCompletion = ({
  totalLessons,
  completedLessons,
  quizzes,
  quizResults,
  testResult,
}) => {
  const lessonRatio = totalLessons > 0 ? completedLessons / totalLessons : 0

  const latestQuizScores = quizzes.map((quiz) => {
    const attempts = quizResults?.[quiz.quizId] || []
    return attempts.at(-1)?.percentage || 0
  })

  const quizAverage =
    latestQuizScores.length > 0
      ? latestQuizScores.reduce((sum, score) => sum + score, 0) / latestQuizScores.length
      : 0

  const testScore = testResult?.percentage || 0
  const progressPercentage = Math.round(
    lessonRatio * 50 + (quizAverage / 100) * 25 + (testScore / 100) * 25,
  )

  return {
    lessonRatio,
    quizAverage: Math.round(quizAverage),
    testScore,
    progressPercentage,
    hasPassedTest: Boolean(testResult?.passed),
    allLessonsCompleted: totalLessons > 0 && completedLessons === totalLessons,
  }
}
