export const STORAGE_KEYS = {
  users: 'elearn_users',
  session: 'elearn_session',
  theme: 'elearn_theme',
  wishlist: 'elearn_wishlist',
  progress: 'elearn_progress',
  enrollments: 'elearn_enrollments',
  reviews: 'elearn_reviews',
  quizResults: 'elearn_quiz_results',
  testResults: 'elearn_test_results',
  certificates: 'elearn_certificates',
}

const isBrowser = typeof window !== 'undefined'

const readJson = (key, fallbackValue) => {
  if (!isBrowser) {
    return fallbackValue
  }

  try {
    const item = window.localStorage.getItem(key)
    return item ? JSON.parse(item) : fallbackValue
  } catch (error) {
    console.error(`Failed to parse localStorage key: ${key}`, error)
    return fallbackValue
  }
}

const writeJson = (key, value) => {
  if (!isBrowser) {
    return
  }

  window.localStorage.setItem(key, JSON.stringify(value))
}

export const getUsers = () => readJson(STORAGE_KEYS.users, [])

export const saveUsers = (users) => {
  writeJson(STORAGE_KEYS.users, users)
}

export const getSession = () => readJson(STORAGE_KEYS.session, null)

export const setSession = (userId) => {
  writeJson(STORAGE_KEYS.session, {
    userId,
    loggedInAt: new Date().toISOString(),
  })
}

export const clearSession = () => {
  if (!isBrowser) {
    return
  }

  window.localStorage.removeItem(STORAGE_KEYS.session)
}

export const getTheme = () => {
  if (!isBrowser) {
    return 'light'
  }

  const savedTheme = window.localStorage.getItem(STORAGE_KEYS.theme)
  return savedTheme || 'light'
}

export const setTheme = (theme) => {
  if (!isBrowser) {
    return
  }

  window.localStorage.setItem(STORAGE_KEYS.theme, theme)
}

const getMapByKeyAndUser = (key, userId) => {
  if (!userId) {
    return []
  }

  const map = readJson(key, {})
  return map[userId] || []
}

const updateMapByKeyAndUser = (key, userId, value) => {
  if (!userId) {
    return []
  }

  const map = readJson(key, {})
  map[userId] = value
  writeJson(key, map)
  return map[userId]
}

export const getWishlistByUser = (userId) =>
  getMapByKeyAndUser(STORAGE_KEYS.wishlist, userId)

export const toggleWishlistCourse = (userId, courseId) => {
  const currentWishlist = getWishlistByUser(userId)
  const exists = currentWishlist.includes(courseId)

  const nextWishlist = exists
    ? currentWishlist.filter((id) => id !== courseId)
    : [...currentWishlist, courseId]

  return updateMapByKeyAndUser(STORAGE_KEYS.wishlist, userId, nextWishlist)
}

export const isCourseWishlisted = (userId, courseId) =>
  getWishlistByUser(userId).includes(courseId)

export const getEnrollmentsByUser = (userId) =>
  getMapByKeyAndUser(STORAGE_KEYS.enrollments, userId)

export const enrollInCourse = (userId, courseId) => {
  const currentEnrollments = getEnrollmentsByUser(userId)

  if (currentEnrollments.includes(courseId)) {
    return currentEnrollments
  }

  return updateMapByKeyAndUser(STORAGE_KEYS.enrollments, userId, [
    ...currentEnrollments,
    courseId,
  ])
}

export const getProgressByUser = (userId) => {
  if (!userId) {
    return {}
  }

  const map = readJson(STORAGE_KEYS.progress, {})
  return map[userId] || {}
}

export const markLessonCompleted = (userId, courseId, lessonId) => {
  if (!userId) {
    return {}
  }

  const progressMap = readJson(STORAGE_KEYS.progress, {})
  const userProgress = progressMap[userId] || {}
  const courseProgress = userProgress[courseId] || { completedLessons: [] }

  if (!courseProgress.completedLessons.includes(lessonId)) {
    courseProgress.completedLessons.push(lessonId)
  }

  userProgress[courseId] = courseProgress
  progressMap[userId] = userProgress

  writeJson(STORAGE_KEYS.progress, progressMap)

  return userProgress
}

export const isLessonCompleted = (userId, courseId, lessonId) => {
  const progressByUser = getProgressByUser(userId)
  const completedLessons = progressByUser[courseId]?.completedLessons || []
  return completedLessons.includes(lessonId)
}

export const getReviewsByCourse = (courseId) => {
  const reviewsMap = readJson(STORAGE_KEYS.reviews, {})
  return reviewsMap[courseId] || []
}

export const addCourseReview = (courseId, review) => {
  const reviewsMap = readJson(STORAGE_KEYS.reviews, {})
  const currentReviews = reviewsMap[courseId] || []

  reviewsMap[courseId] = [review, ...currentReviews]
  writeJson(STORAGE_KEYS.reviews, reviewsMap)

  return reviewsMap[courseId]
}

export const getQuizResultsByUser = (userId) => {
  if (!userId) {
    return {}
  }

  const map = readJson(STORAGE_KEYS.quizResults, {})
  return map[userId] || {}
}

export const getQuizResultsByCourse = (userId, courseId) => {
  const userResults = getQuizResultsByUser(userId)
  return userResults[courseId] || {}
}

export const saveQuizResult = (userId, courseId, quizId, result) => {
  if (!userId) {
    return null
  }

  const map = readJson(STORAGE_KEYS.quizResults, {})
  const userResults = map[userId] || {}
  const courseResults = userResults[courseId] || {}
  const attempts = courseResults[quizId] || []

  courseResults[quizId] = [...attempts, result]
  userResults[courseId] = courseResults
  map[userId] = userResults

  writeJson(STORAGE_KEYS.quizResults, map)

  return courseResults[quizId]
}

export const getTestResultsByUser = (userId) => {
  if (!userId) {
    return {}
  }

  const map = readJson(STORAGE_KEYS.testResults, {})
  return map[userId] || {}
}

export const getTestAttemptsByCourse = (userId, courseId) => {
  const userResults = getTestResultsByUser(userId)
  return userResults[courseId]?.attempts || []
}

export const getLatestTestAttempt = (userId, courseId) => {
  const attempts = getTestAttemptsByCourse(userId, courseId)
  return attempts.at(-1) || null
}

export const saveTestAttempt = (userId, courseId, attempt) => {
  if (!userId) {
    return null
  }

  const map = readJson(STORAGE_KEYS.testResults, {})
  const userResults = map[userId] || {}
  const courseRecord = userResults[courseId] || { attempts: [] }

  courseRecord.attempts = [...courseRecord.attempts, attempt]
  userResults[courseId] = courseRecord
  map[userId] = userResults

  writeJson(STORAGE_KEYS.testResults, map)

  return courseRecord.attempts
}

export const getCertificatesByUser = (userId) => {
  if (!userId) {
    return {}
  }

  const map = readJson(STORAGE_KEYS.certificates, {})
  return map[userId] || {}
}

export const getCertificateByCourse = (userId, courseId) => {
  const userCertificates = getCertificatesByUser(userId)
  return userCertificates[courseId] || null
}

export const saveCertificateRecord = (userId, courseId, record) => {
  if (!userId) {
    return null
  }

  const map = readJson(STORAGE_KEYS.certificates, {})
  const userCertificates = map[userId] || {}

  userCertificates[courseId] = record
  map[userId] = userCertificates

  writeJson(STORAGE_KEYS.certificates, map)

  return record
}
