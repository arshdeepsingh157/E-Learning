import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import ProgressBar from '../components/common/ProgressBar'
import Modal from '../components/common/Modal'
import { useAuth } from '../context/AuthContext'
import { courses } from '../data/courses'
import quizzesData from '../data/quizzes.json'
import { getTotalLessons } from '../utils/courseHelpers'
import { getAssessmentCompletion } from '../utils/quizEngine'
import {
  getCertificateByCourse,
  getEnrollmentsByUser,
  getLatestTestAttempt,
  getProgressByUser,
  getQuizResultsByCourse,
  getWishlistByUser,
} from '../utils/storage'

const DashboardPage = () => {
  const { user } = useAuth()
  const [isTipsOpen, setIsTipsOpen] = useState(false)

  const enrollments = getEnrollmentsByUser(user.id)
  const wishlist = getWishlistByUser(user.id)
  const progressMap = getProgressByUser(user.id)

  const enrolledCourses = useMemo(
    () => courses.filter((course) => enrollments.includes(course.id)),
    [enrollments],
  )

  const wishlistedCourses = useMemo(
    () => courses.filter((course) => wishlist.includes(course.id)),
    [wishlist],
  )

  const enrichedProgress = useMemo(() => {
    return enrolledCourses.map((course) => {
      const completedLessons = progressMap[course.id]?.completedLessons || []
      const totalLessons = getTotalLessons(course)
      const quizzes = quizzesData.find((item) => item.courseId === course.id)?.moduleQuizzes || []
      const quizResults = getQuizResultsByCourse(user.id, course.id)
      const latestTestAttempt = getLatestTestAttempt(user.id, course.id)
      const certificate = getCertificateByCourse(user.id, course.id)

      const completion = getAssessmentCompletion({
        totalLessons,
        completedLessons: completedLessons.length,
        quizzes,
        quizResults,
        testResult: latestTestAttempt,
      })

      return {
        course,
        totalLessons,
        completedLessons: completedLessons.length,
        quizzes,
        latestTestAttempt,
        completion,
        certificate,
      }
    })
  }, [enrolledCourses, progressMap, user.id])

  const overallCompletion = useMemo(() => {
    if (enrichedProgress.length === 0) {
      return 0
    }

    const total = enrichedProgress.reduce(
      (sum, item) => sum + item.completion.progressPercentage,
      0,
    )

    return Math.round(total / enrichedProgress.length)
  }, [enrichedProgress])

  const completedCourses = enrichedProgress.filter(
    (item) => item.completion.progressPercentage >= 100 || item.certificate,
  ).length
  const inProgressCourses = Math.max(0, enrichedProgress.length - completedCourses)

  return (
    <section className="page-shell py-10">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-brand-700">
            Learner Dashboard
          </p>
          <h1 className="mt-2 text-3xl font-extrabold">Welcome back, {user.name}</h1>
        </div>
        <button type="button" className="btn-secondary" onClick={() => setIsTipsOpen(true)}>
          Productivity Tips
        </button>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        <article className="glass p-5">
          <p className="text-sm text-[color:var(--muted)]">Overall Completion</p>
          <p className="mt-2 text-3xl font-extrabold">{overallCompletion}%</p>
          <div className="mt-3">
            <ProgressBar value={overallCompletion} />
          </div>
        </article>
        <article className="glass p-5">
          <p className="text-sm text-[color:var(--muted)]">Completed Courses</p>
          <p className="mt-2 text-3xl font-extrabold">{completedCourses}</p>
        </article>
        <article className="glass p-5">
          <p className="text-sm text-[color:var(--muted)]">In Progress Courses</p>
          <p className="mt-2 text-3xl font-extrabold">{inProgressCourses}</p>
        </article>
      </div>

      <div className="mt-4 grid gap-4 md:grid-cols-2">
        <article className="glass p-5">
          <p className="text-sm text-[color:var(--muted)]">Enrolled Courses</p>
          <p className="mt-2 text-3xl font-extrabold">{enrolledCourses.length}</p>
        </article>
        <article className="glass p-5">
          <p className="text-sm text-[color:var(--muted)]">Wishlist</p>
          <p className="mt-2 text-3xl font-extrabold">{wishlistedCourses.length}</p>
          <p className="mt-1 text-xs text-[color:var(--muted)]">{user.email}</p>
        </article>
      </div>

      <div className="mt-6 grid gap-5 lg:grid-cols-2">
        <div className="glass p-5">
          <h2 className="text-xl font-bold">In Progress</h2>
          <div className="mt-4 space-y-3">
            {enrolledCourses.length === 0 && (
              <p className="text-sm text-[color:var(--muted)]">
                No enrolled courses yet. Start from the courses page.
              </p>
            )}

            {enrichedProgress.map((item) => {
              const { course, completion } = item

              return (
                <article key={course.id} className="rounded-xl border border-[color:var(--border)] p-4">
                  <div className="mb-2 flex items-center justify-between gap-2">
                    <p className="font-semibold">{course.title}</p>
                    <span className="text-sm font-semibold text-brand-700">{completion.progressPercentage}%</span>
                  </div>
                  <div className="space-y-2">
                    <ProgressBar value={completion.progressPercentage} label="Course progress" />
                    <div className="grid gap-2 text-xs text-[color:var(--muted)] md:grid-cols-3">
                      <p>Lessons: {item.completedLessons}/{item.totalLessons}</p>
                      <p>Quiz Avg: {completion.quizAverage}%</p>
                      <p>Final Test: {completion.testScore}%</p>
                    </div>

                    <p className={`text-xs font-semibold ${completion.hasPassedTest ? 'text-emerald-700' : 'text-amber-700'}`}>
                      {completion.hasPassedTest
                        ? 'Final test passed'
                        : 'Final test not passed yet'}
                    </p>

                    <div className="flex flex-wrap gap-2">
                      <Link to={`/courses/${course.id}/test`} className="btn-secondary">
                        Final Test
                      </Link>
                      {completion.hasPassedTest && (
                        <Link to={`/courses/${course.id}/certificate`} className="btn-primary">
                          Certificate
                        </Link>
                      )}
                    </div>
                  </div>
                  <Link to={`/courses/${course.id}`} className="mt-3 inline-flex text-sm font-semibold text-brand-700 hover:underline">
                    Continue Learning
                  </Link>
                </article>
              )
            })}
          </div>
        </div>

        <div className="glass p-5">
          <h2 className="text-xl font-bold">Wishlist</h2>
          <div className="mt-4 space-y-3">
            {wishlistedCourses.length === 0 && (
              <p className="text-sm text-[color:var(--muted)]">Your wishlist is currently empty.</p>
            )}
            {wishlistedCourses.map((course) => (
              <article
                key={course.id}
                className="flex items-center justify-between rounded-xl border border-[color:var(--border)] p-4"
              >
                <div>
                  <p className="font-semibold">{course.title}</p>
                  <p className="text-xs text-[color:var(--muted)]">{course.level} • {course.category}</p>
                </div>
                <Link to={`/courses/${course.id}`} className="btn-secondary">
                  View
                </Link>
              </article>
            ))}
          </div>
        </div>
      </div>

      <Modal isOpen={isTipsOpen} title="High-Impact Learning Routine" onClose={() => setIsTipsOpen(false)}>
        <ul className="list-disc space-y-2 pl-5 text-sm text-[color:var(--muted)]">
          <li>Schedule 30-45 minute deep work blocks and avoid multitasking.</li>
          <li>Complete one lesson, then write a quick recap to lock in memory.</li>
          <li>Review your dashboard weekly and finish low-progress modules first.</li>
        </ul>
      </Modal>
    </section>
  )
}

export default DashboardPage
