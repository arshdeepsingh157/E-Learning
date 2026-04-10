import { Link } from 'react-router-dom'

const Footer = () => {
  return (
    <footer className="mt-16 border-t border-[color:var(--border)] py-8">
      <div className="page-shell flex flex-col items-center justify-between gap-4 text-sm text-[color:var(--muted)] md:flex-row">
        <p>© {new Date().getFullYear()} E-Learn Hub. All rights reserved.</p>
        <div className="flex items-center gap-5">
          <Link to="/courses" className="transition hover:text-[color:var(--text)]">
            Courses
          </Link>
          <Link to="/dashboard" className="transition hover:text-[color:var(--text)]">
            Dashboard
          </Link>
          <a href="#" className="transition hover:text-[color:var(--text)]">
            Terms
          </a>
        </div>
      </div>
    </footer>
  )
}

export default Footer
