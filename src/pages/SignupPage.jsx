import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { useToast } from '../context/ToastContext'

const SignupPage = () => {
  const [form, setForm] = useState({ name: '', email: '', password: '' })
  const { signup } = useAuth()
  const { showToast } = useToast()
  const navigate = useNavigate()

  const handleSubmit = (event) => {
    event.preventDefault()

    const result = signup(form)

    if (!result.ok) {
      showToast(result.message, 'error')
      return
    }

    showToast('Account created successfully.', 'success')
    navigate('/dashboard')
  }

  return (
    <section className="page-shell py-12">
      <div className="mx-auto max-w-md">
        <div className="glass p-6 md:p-8">
          <h1 className="text-3xl font-extrabold">Create Account</h1>
          <p className="mt-2 text-sm">Build your profile and start tracking your learning journey.</p>

          <form className="mt-5 space-y-3" onSubmit={handleSubmit}>
            <label className="block space-y-1">
              <span className="text-sm font-semibold">Full Name</span>
              <input
                type="text"
                value={form.name}
                onChange={(event) =>
                  setForm((prev) => ({ ...prev, name: event.target.value }))
                }
                className="w-full rounded-xl border border-slate-300 bg-white/80 px-3 py-2 text-sm outline-none ring-brand-300 transition focus:ring-2 dark:border-slate-600 dark:bg-slate-800"
                required
              />
            </label>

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
                minLength={6}
                className="w-full rounded-xl border border-slate-300 bg-white/80 px-3 py-2 text-sm outline-none ring-brand-300 transition focus:ring-2 dark:border-slate-600 dark:bg-slate-800"
                required
              />
            </label>

            <button type="submit" className="btn-primary w-full justify-center">
              Create Account
            </button>
          </form>

          <p className="mt-4 text-sm text-[color:var(--muted)]">
            Already have an account?{' '}
            <Link to="/login" className="font-semibold text-brand-700 hover:underline">
              Login here
            </Link>
          </p>
        </div>
      </div>
    </section>
  )
}

export default SignupPage
