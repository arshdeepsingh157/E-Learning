import { CheckCircle2, PlayCircle } from 'lucide-react'
import { Link, useParams } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { useToast } from '../context/ToastContext'
import { courses } from '../data/courses'
import { isLessonCompleted, markLessonCompleted } from '../utils/storage'

const LessonPage = () => {
  const { courseId, lessonId } = useParams()
  const { user } = useAuth()
  const { showToast } = useToast()

  const course = courses.find((item) => item.id === courseId)
  const lesson = course?.curriculum
    .flatMap((section) => section.lessons)
    .find((item) => item.id === lessonId)

  if (!course || !lesson) {
    return (
      <section className="page-shell py-10">
        <div className="glass p-8 text-center">
          <h1 className="text-2xl font-bold">Lesson not found</h1>
          <Link to="/courses" className="btn-primary mt-4 inline-flex">
            Back to Courses
          </Link>
        </div>
      </section>
    )
  }

  const completed = user ? isLessonCompleted(user.id, course.id, lesson.id) : false

  const handleComplete = () => {
    if (!user) {
      return
    }

    markLessonCompleted(user.id, course.id, lesson.id)
    showToast('Lesson marked as completed.', 'success')
  }

  return (
    <section className="page-shell py-10">
      <div className="space-y-5">
        <div className="glass p-5">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-brand-700">
            Lesson Player
          </p>
          <h1 className="mt-2 text-3xl font-extrabold">{lesson.title}</h1>
          <p className="mt-2 text-sm text-[color:var(--muted)]">
            {course.title} • {lesson.duration}
          </p>
        </div>

        <div className="glass overflow-hidden">
          <div className="aspect-video w-full">
            <iframe
              className="h-full w-full"
              src={lesson.videoUrl}
              title={lesson.title}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
            />
          </div>
          <div className="flex flex-wrap items-center justify-between gap-3 p-4">
            <p>{lesson.summary}</p>
            <div className="flex gap-2">
              <Link to={`/courses/${course.id}`} className="btn-secondary">
                <PlayCircle size={16} /> Course Overview
              </Link>
              <button
                type="button"
                className="btn-primary"
                onClick={handleComplete}
                disabled={completed}
              >
                <CheckCircle2 size={16} />
                {completed ? 'Completed' : 'Mark Complete'}
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default LessonPage
