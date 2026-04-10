import { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { useToast } from '../context/ToastContext'

const LoginPage = () => {
  const [form, setForm] = useState({ email: '', password: '' })
  const { login } = useAuth()
  const { showToast } = useToast()
  const navigate = useNavigate()
  const location = useLocation()

  const from = location.state?.from || '/dashboard'

  const handleSubmit = (event) => {
    event.preventDefault()

    const result = login(form)

    if (!result.ok) {
      showToast(result.message, 'error')
      return
    }

    showToast(`Welcome back, ${result.user.name}.`, 'success')
    navigate(from)
  }

  return (
    <section className="page-shell py-12">
      <div className="mx-auto max-w-md">
        <div className="glass p-6 md:p-8">
          <h1 className="text-3xl font-extrabold">Login</h1>
          <p className="mt-2 text-sm">
            Demo account: <strong>demo@elearnhub.dev</strong> / <strong>demo1234</strong>
          </p>

          <form className="mt-5 space-y-3" onSubmit={handleSubmit}>
            <label className="block space-y-1">
              <span className="text-sm font-semibold">Email</span>
              <input
                type="email"
                value={form.email}
                onChange={(event) =>
                  setForm((prev) => ({ ...prev, email: event.target.value }))
                }
                className="w-full rounded-xl border border-slate-300 bg-white/80 px-3 py-2 text-sm outline-none ring-brand-300 transition focus:ring-2 dark:border-slate-600 dark:bg-slate-800"
                required
              />
            </label>

            <label className="block space-y-1">
              <span className="text-sm font-semibold">Password</span>
              <input
                type="password"
                value={form.password}
                onChange={(event) =>
                  setForm((prev) => ({ ...prev, password: event.target.value }))
                }
                className="w-full rounded-xl border border-slate-300 bg-white/80 px-3 py-2 text-sm outline-none ring-brand-300 transition focus:ring-2 dark:border-slate-600 dark:bg-slate-800"
                required
              />
            </label>

            <button type="submit" className="btn-primary w-full justify-center">
              Login
            </button>
          </form>

          <p className="mt-4 text-sm text-[color:var(--muted)]">
            New here?{' '}
            <Link to="/signup" className="font-semibold text-brand-700 hover:underline">
              Create an account
            </Link>
          </p>
        </div>
      </div>
    </section>
  )
}

export default LoginPage
