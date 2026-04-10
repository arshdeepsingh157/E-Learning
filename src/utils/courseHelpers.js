export const flattenLessons = (course) =>
  course.curriculum.flatMap((section) => section.lessons)

export const getTotalLessons = (course) => flattenLessons(course).length

export const getProgressStats = (course, completedLessons = []) => {
  const total = getTotalLessons(course)
  const completed = completedLessons.length
  const percentage = total === 0 ? 0 : Math.round((completed / total) * 100)

  return {
    total,
    completed,
    percentage,
  }
}

export const calculateAverageRating = (baseRating, baseCount, localReviews) => {
  const localCount = localReviews.length

  if (localCount === 0) {
    return {
      rating: baseRating,
      count: baseCount,
    }
  }

  const localAverage =
    localReviews.reduce((sum, review) => sum + review.rating, 0) / localCount

  const rating =
    (baseRating * baseCount + localAverage * localCount) / (baseCount + localCount)

  return {
    rating: Number(rating.toFixed(1)),
    count: baseCount + localCount,
  }
}
