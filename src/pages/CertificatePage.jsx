import { Download } from 'lucide-react'
import { useMemo, useRef, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import CertificatePreview from '../components/course/CertificatePreview'
import { useAuth } from '../context/AuthContext'
import { useToast } from '../context/ToastContext'
import { courses } from '../data/courses'
import { downloadCertificatePdf } from '../utils/certificate'
import {
  getCertificateByCourse,
  getLatestTestAttempt,
  getProgressByUser,
  saveCertificateRecord,
} from '../utils/storage'

const CertificatePage = () => {
  const { courseId } = useParams()
  const { user } = useAuth()
  const { showToast } = useToast()
  const certificateRef = useRef(null)
  const [isDownloading, setIsDownloading] = useState(false)

  const course = courses.find((item) => item.id === courseId)

  const latestTestAttempt = getLatestTestAttempt(user.id, courseId)
  const hasPassedTest = Boolean(latestTestAttempt?.passed)

  const progressMap = getProgressByUser(user.id)
  const completedLessons = progressMap[courseId]?.completedLessons || []
  const totalLessons = course
    ? course.curriculum.reduce((sum, section) => sum + section.lessons.length, 0)
    : 0
  const allLessonsCompleted = totalLessons > 0 && completedLessons.length === totalLessons

  const issuedRecord = useMemo(() => {
    const existing = getCertificateByCourse(user.id, courseId)

    if (existing) {
      return existing
    }

    if (!hasPassedTest) {
      return null
    }

    const record = {
      userId: user.id,
      userName: user.name,
      courseId,
      courseName: course?.title || 'Course',
      issuedAt: new Date().toISOString(),
      score: latestTestAttempt.percentage,
    }

    saveCertificateRecord(user.id, courseId, record)
    return record
  }, [course?.title, courseId, hasPassedTest, latestTestAttempt?.percentage, user.id, user.name])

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

  if (!hasPassedTest) {
    return (
      <section className="page-shell py-10">
        <div className="glass mx-auto max-w-3xl p-8 text-center">
          <h1 className="text-2xl font-bold">Certificate Locked</h1>
          <p className="mt-2 text-sm text-[color:var(--muted)]">
            Pass the final test with at least 70% to unlock certificate generation.
          </p>
          <Link to={`/courses/${courseId}/test`} className="btn-primary mt-5 inline-flex">
            Take Final Test
          </Link>
        </div>
      </section>
    )
  }

  const handleDownload = async () => {
    if (!certificateRef.current || !issuedRecord) {
      return
    }

    try {
      setIsDownloading(true)
      await downloadCertificatePdf({
        element: certificateRef.current,
        fileName: `${course.slug}-certificate.pdf`,
      })
      showToast('Certificate downloaded successfully.', 'success')
    } catch (error) {
      console.error(error)
      showToast('Unable to generate certificate. Try again.', 'error')
    } finally {
      setIsDownloading(false)
    }
  }

  return (
    <section className="page-shell py-10">
      <div className="mx-auto max-w-5xl space-y-5">
        <div className="glass p-5">
          <h1 className="text-3xl font-extrabold">Course Certificate</h1>
          <p className="mt-2 text-sm text-[color:var(--muted)]">
            Final test score: {latestTestAttempt?.percentage}% • Lessons complete: {completedLessons.length}/{totalLessons}
          </p>
          {!allLessonsCompleted && (
            <p className="mt-2 text-xs font-semibold text-amber-700">
              You passed the test. Finish all lessons for full course mastery.
            </p>
          )}
          <button
            type="button"
            className="btn-primary mt-4"
            onClick={handleDownload}
            disabled={isDownloading}
          >
            <Download size={16} /> {isDownloading ? 'Generating...' : 'Download Certificate (PDF)'}
          </button>
        </div>

        {issuedRecord && (
          <CertificatePreview
            ref={certificateRef}
            userName={issuedRecord.userName}
            courseName={issuedRecord.courseName}
            issuedAt={issuedRecord.issuedAt}
          />
        )}
      </div>
    </section>
  )
}

export default CertificatePage
