import { ClipboardCheck, FileBadge2, Heart, PlayCircle, Star } from 'lucide-react'
import { useMemo, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import QuizCard from '../components/quiz/QuizCard'
import RatingStars from '../components/course/RatingStars'
import { useAuth } from '../context/AuthContext'
import { useToast } from '../context/ToastContext'
import { courses } from '../data/courses'
import quizzesData from '../data/quizzes.json'
import testsData from '../data/tests.json'
import { formatPriceInr } from '../utils/currency'
import { calculateAverageRating } from '../utils/courseHelpers'
import {
  addCourseReview,
  enrollInCourse,
  getCertificateByCourse,
  getEnrollmentsByUser,
  getLatestTestAttempt,
  getQuizResultsByCourse,
  getReviewsByCourse,
  getWishlistByUser,
  toggleWishlistCourse,
} from '../utils/storage'

const CourseDetailPage = () => {
  const { courseId } = useParams()
  const course = courses.find((item) => item.id === courseId)
  const [ratingInput, setRatingInput] = useState(5)
  const [comment, setComment] = useState('')
  const [reviews, setReviews] = useState(() =>
    course ? getReviewsByCourse(course.id) : [],
  )
  const { user, isAuthenticated } = useAuth()
  const { showToast } = useToast()
  const navigate = useNavigate()

  const wishlist = isAuthenticated ? getWishlistByUser(user.id) : []
  const enrollments = isAuthenticated ? getEnrollmentsByUser(user.id) : []

  const courseQuizSet = course
    ? quizzesData.find((item) => item.courseId === course.id)
    : null
  const moduleQuizzes = courseQuizSet?.moduleQuizzes || []
  const quizAttempts = isAuthenticated && course
    ? getQuizResultsByCourse(user.id, course.id)
    : {}

  const finalTest = course
    ? testsData.find((item) => item.courseId === course.id)
    : null
  const latestTestAttempt = isAuthenticated && course
    ? getLatestTestAttempt(user.id, course.id)
    : null
  const certificate = isAuthenticated && course
    ? getCertificateByCourse(user.id, course.id)
    : null

  const isWishlisted = course ? wishlist.includes(course.id) : false
  const isEnrolled = course ? enrollments.includes(course.id) : false

  const overallRating = useMemo(() => {
    if (!course) {
      return { rating: 0, count: 0 }
    }

    return calculateAverageRating(course.rating, course.reviewsCount, reviews)
  }, [course, reviews])

  if (!course) {
    return (
      <section className="page-shell py-10">
        <div className="glass p-8 text-center">
          <h1 className="text-2xl font-bold">Course not found</h1>
          <Link to="/courses" className="btn-primary mt-4 inline-flex">
            Back to Courses
          </Link>
        </div>
      </section>
    )
  }

  const requireAuth = () => {
    if (isAuthenticated) {
      return true
    }

    showToast('Please login first.', 'info')
    navigate('/login')
    return false
  }

  const handleEnroll = () => {
    if (!requireAuth()) {
      return
    }

    enrollInCourse(user.id, course.id)
    showToast('You are enrolled. Start your first lesson now.', 'success')
  }

  const handleWishlist = () => {
    if (!requireAuth()) {
      return
    }

    const nextWishlist = toggleWishlistCourse(user.id, course.id)
    showToast(
      nextWishlist.includes(course.id)
        ? 'Added to wishlist.'
        : 'Removed from wishlist.',
      'success',
    )
  }

  const handleSubmitReview = (event) => {
    event.preventDefault()

    if (!requireAuth()) {
      return
    }

    if (!comment.trim()) {
      showToast('Please write a short review.', 'error')
      return
    }

    const review = {
      id: `${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
      userName: user.name,
      rating: Number(ratingInput),
      comment: comment.trim(),
      createdAt: new Date().toISOString(),
    }

    const nextReviews = addCourseReview(course.id, review)
    setReviews(nextReviews)
    setComment('')
    setRatingInput(5)
    showToast('Review added successfully.', 'success')
  }

  return (
    <section className="page-shell py-10">
      <div className="grid gap-6 lg:grid-cols-[2fr,1fr]">
        <div className="space-y-5">
          <div className="glass overflow-hidden">
            <img
              src={course.thumbnail}
              alt={course.title}
              className="h-60 w-full object-cover md:h-72"
            />
            <div className="space-y-3 p-6">
              <span className="badge border-brand-200 bg-brand-50 text-brand-700">
                {course.category}
              </span>
              <h1 className="text-3xl font-extrabold">{course.title}</h1>
              <p>{course.description}</p>
              <div className="flex flex-wrap items-center gap-3">
                <RatingStars rating={overallRating.rating} />
                <p className="text-sm text-[color:var(--muted)]">
                  {overallRating.count} ratings
                </p>
              </div>
              <div className="flex flex-wrap gap-2">
                {course.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-700 dark:bg-slate-800 dark:text-slate-200"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="glass p-6">
            <h2 className="text-2xl font-bold">Curriculum</h2>
            <div className="mt-3 space-y-3">
              {course.curriculum.map((section) => (
                <div
                  key={section.id}
                  className="rounded-xl border border-[color:var(--border)] bg-white/60 p-4 dark:bg-slate-900/50"
                >
                  <h3 className="font-semibold">{section.title}</h3>
                  <div className="mt-3 space-y-2">
                    {section.lessons.map((lesson) => (
                      <div
                        key={lesson.id}
                        className="flex flex-col justify-between gap-2 rounded-lg border border-[color:var(--border)] p-3 md:flex-row md:items-center"
                      >
                        <div>
                          <p className="font-semibold">{lesson.title}</p>
                          <p className="text-xs text-[color:var(--muted)]">
                            {lesson.duration} • {lesson.summary}
                          </p>
                        </div>
                        <Link
                          to={`/courses/${course.id}/lesson/${lesson.id}`}
                          className="btn-secondary"
                        >
                          <PlayCircle size={15} /> Watch
                        </Link>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="glass p-6">
            <h2 className="text-2xl font-bold">Module Quizzes</h2>
            {moduleQuizzes.length === 0 ? (
              <p className="mt-2 text-sm text-[color:var(--muted)]">No quizzes for this course yet.</p>
            ) : (
              <div className="mt-4 grid gap-3 md:grid-cols-2">
                {moduleQuizzes.map((quiz) => (
                  <QuizCard
                    key={quiz.quizId}
                    courseId={course.id}
                    quiz={quiz}
                    attempts={quizAttempts[quiz.quizId] || []}
                  />
                ))}
              </div>
            )}
          </div>

          <div className="glass p-6">
            <h2 className="text-2xl font-bold">Ratings & Reviews</h2>
            <form className="mt-4 space-y-3" onSubmit={handleSubmitReview}>
              <label className="block text-sm font-semibold">Your Rating</label>
              <select
                value={ratingInput}
                onChange={(event) => setRatingInput(event.target.value)}
                className="w-full rounded-xl border border-slate-300 bg-white/80 px-3 py-2 text-sm outline-none ring-brand-300 focus:ring-2 dark:border-slate-600 dark:bg-slate-800"
              >
                {[5, 4, 3, 2, 1].map((value) => (
                  <option key={value} value={value}>
                    {value} star{value > 1 ? 's' : ''}
                  </option>
                ))}
              </select>

              <label className="block text-sm font-semibold">Your Review</label>
              <textarea
                value={comment}
                onChange={(event) => setComment(event.target.value)}
                rows={3}
                placeholder="Share your learning experience"
                className="w-full rounded-xl border border-slate-300 bg-white/80 px-3 py-2 text-sm outline-none ring-brand-300 focus:ring-2 dark:border-slate-600 dark:bg-slate-800"
              />

              <button type="submit" className="btn-primary">
                Submit Review
              </button>
            </form>

            <div className="mt-5 space-y-3">
              {reviews.length === 0 && (
                <p className="text-sm text-[color:var(--muted)]">No local reviews yet.</p>
              )}
              {reviews.map((review) => (
                <article
                  key={review.id}
                  className="rounded-xl border border-[color:var(--border)] p-4"
                >
                  <div className="mb-2 flex items-center justify-between">
                    <p className="font-semibold">{review.userName}</p>
                    <div className="inline-flex items-center gap-1 text-amber-500">
                      <Star size={14} className="fill-current" />
                      <span className="text-xs font-semibold">{review.rating}</span>
                    </div>
                  </div>
                  <p className="text-sm">{review.comment}</p>
                </article>
              ))}
            </div>
          </div>
        </div>

        <aside className="space-y-4">
          <div className="glass p-5">
            <p className="text-sm font-semibold text-[color:var(--muted)]">Instructor</p>
            <div className="mt-3 flex items-center gap-3">
              <img
                src={course.instructor.avatar}
                alt={course.instructor.name}
                className="h-12 w-12 rounded-full object-cover"
              />
              <div>
                <p className="font-semibold">{course.instructor.name}</p>
                <p className="text-xs text-[color:var(--muted)]">{course.instructor.title}</p>
              </div>
            </div>
            <p className="mt-3 text-sm">{course.instructor.bio}</p>
          </div>

          <div className="glass p-5">
            <p className="text-2xl font-extrabold text-brand-700">
              {formatPriceInr(course.price)}
            </p>
            <p className="mt-1 text-sm text-[color:var(--muted)]">{course.duration} total content</p>
            <div className="mt-4 space-y-2">
              <button
                type="button"
                className="btn-primary w-full"
                onClick={handleEnroll}
                disabled={isEnrolled}
              >
                <PlayCircle size={16} /> {isEnrolled ? 'Already Enrolled' : 'Enroll Now'}
              </button>
              <button type="button" className="btn-secondary w-full" onClick={handleWishlist}>
                <Heart size={16} className={isWishlisted ? 'fill-rose-500 text-rose-500' : ''} />
                {isWishlisted ? 'Wishlisted' : 'Add to Wishlist'}
              </button>
            </div>
          </div>

          {finalTest && (
            <div className="glass p-5">
              <p className="text-sm font-semibold text-[color:var(--muted)]">Final Assessment</p>
              <h3 className="mt-1 text-lg font-bold">{finalTest.title}</h3>
              <p className="mt-1 text-xs text-[color:var(--muted)]">Pass score: {finalTest.passingScore}%</p>

              {latestTestAttempt && (
                <p className="mt-2 text-xs font-semibold text-brand-700">
                  Latest score: {latestTestAttempt.percentage}% ({latestTestAttempt.passed ? 'Passed' : 'Not Passed'})
                </p>
              )}

              <Link to={`/courses/${course.id}/test`} className="btn-secondary mt-4 w-full">
                <ClipboardCheck size={16} /> Take Final Test
              </Link>

              {latestTestAttempt?.passed && (
                <Link to={`/courses/${course.id}/certificate`} className="btn-primary mt-2 w-full">
                  <FileBadge2 size={16} />
                  {certificate ? 'View Certificate' : 'Generate Certificate'}
                </Link>
              )}
            </div>
          )}
        </aside>
      </div>
    </section>
  )
}

export default CourseDetailPage
