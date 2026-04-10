import {
  BookOpen,
  ClipboardCheck,
  FileBadge2,
  Heart,
  LayoutDashboard,
  LogIn,
  LogOut,
  Menu,
  X,
} from 'lucide-react'
import { useState } from 'react'
import { Link, NavLink, useNavigate } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import { useToast } from '../../context/ToastContext'
import { getEnrollmentsByUser } from '../../utils/storage'
import ThemeToggle from './ThemeToggle'

const navItemClass = ({ isActive }) =>
  `rounded-lg px-3 py-2 text-sm font-semibold transition ${
    isActive
      ? 'bg-brand-600 text-white'
      : 'text-[color:var(--text)] hover:bg-white/70 dark:hover:bg-slate-800'
  }`

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false)
  const navigate = useNavigate()
  const { user, isAuthenticated, logout } = useAuth()
  const { showToast } = useToast()
  const firstEnrolledCourseId = isAuthenticated
    ? getEnrollmentsByUser(user.id)[0]
    : null

  const handleLogout = () => {
    logout()
    showToast('Logged out successfully.', 'success')
    navigate('/')
  }

  const closeMenu = () => setIsOpen(false)

  const handleAssessmentsClick = () => {
    if (!isAuthenticated) {
      showToast('Login to access your assessments.', 'info')
      navigate('/login')
      return
    }

    if (!firstEnrolledCourseId) {
      showToast('Enroll in a course first to start assessments.', 'info')
      navigate('/courses')
      return
    }

    navigate(`/courses/${firstEnrolledCourseId}/test`)
  }

  const handleCertificateClick = () => {
    if (!isAuthenticated) {
      showToast('Login to view certificates.', 'info')
      navigate('/login')
      return
    }

    if (!firstEnrolledCourseId) {
      showToast('Complete a course test to unlock certificates.', 'info')
      navigate('/courses')
      return
    }

    navigate(`/courses/${firstEnrolledCourseId}/certificate`)
  }

  return (
    <header className="sticky top-0 z-50 border-b border-[color:var(--border)] bg-[color:var(--bg)]/70 backdrop-blur-md">
      <div className="page-shell flex h-16 items-center justify-between">
        <Link to="/" className="flex items-center gap-2" onClick={closeMenu}>
          <div className=" rounded-xl bg-brand-600 p-2 text-white shadow-lg">
            <BookOpen size={18} />
          </div>
          <span className="font-display text-lg font-bold tracking-tight">E-Learn Hub</span>
        </Link>

        <nav className="hidden items-center gap-2 md:flex">
          <NavLink to="/" className={navItemClass}>
            Home
          </NavLink>
          <NavLink to="/courses" className={navItemClass}>
            Courses
          </NavLink>
          <NavLink to="/dashboard" className={navItemClass}>
            Dashboard
          </NavLink>
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <button type="button" className="btn-secondary" onClick={handleAssessmentsClick}>
            <ClipboardCheck size={16} /> Assessments
          </button>
          <button type="button" className="btn-secondary" onClick={handleCertificateClick}>
            <FileBadge2 size={16} /> Certificates
          </button>
          <ThemeToggle />
          {isAuthenticated ? (
            <>
              <p className="text-sm font-semibold text-[color:var(--muted)]">{user.name}</p>
              <button
                type="button"
                className="btn-secondary"
                onClick={handleLogout}
              >
                <LogOut size={16} /> Logout
              </button>
            </>
          ) : (
            <button
              type="button"
              className="btn-primary"
              onClick={() => navigate('/login')}
            >
              <LogIn size={16} /> Login
            </button>
          )}
        </div>

        <button
          type="button"
          className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-300 md:hidden dark:border-slate-600"
          onClick={() => setIsOpen((prev) => !prev)}
          aria-label="Toggle menu"
        >
          {isOpen ? <X size={18} /> : <Menu size={18} />}
        </button>
      </div>

      {isOpen && (
        <div className="border-t border-[color:var(--border)] bg-[color:var(--bg)]/95 md:hidden">
          <div className="page-shell flex flex-col gap-2 py-3">
            <NavLink to="/" className={navItemClass} onClick={closeMenu}>
              Home
            </NavLink>
            <NavLink to="/courses" className={navItemClass} onClick={closeMenu}>
              <BookOpen size={16} className="inline-block" /> Courses
            </NavLink>
            <NavLink to="/dashboard" className={navItemClass} onClick={closeMenu}>
              <LayoutDashboard size={16} className="inline-block" /> Dashboard
            </NavLink>
            <button type="button" className="btn-secondary" onClick={handleAssessmentsClick}>
              <ClipboardCheck size={16} /> Assessments
            </button>
            <button type="button" className="btn-secondary" onClick={handleCertificateClick}>
              <FileBadge2 size={16} /> Certificates
            </button>
            <ThemeToggle />
            {isAuthenticated ? (
              <button
                type="button"
                className="btn-secondary"
                onClick={() => {
                  handleLogout()
                  closeMenu()
                }}
              >
                <LogOut size={16} /> Logout
              </button>
            ) : (
              <button
                type="button"
                className="btn-primary"
                onClick={() => {
                  navigate('/login')
                  closeMenu()
                }}
              >
                <LogIn size={16} /> Login
              </button>
            )}
            <button
              type="button"
              className="btn-secondary"
              onClick={() => {
                navigate('/dashboard')
                closeMenu()
              }}
            >
              <Heart size={16} /> My Learning
            </button>
          </div>
        </div>
      )}
    </header>
  )
}

export default Navbar
