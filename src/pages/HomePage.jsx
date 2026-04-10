import { ArrowRight, BookCopy, Compass, Sparkles } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

const features = [
  {
    icon: Compass,
    title: 'Explore Curated Paths',
    text: 'Discover role-based learning tracks designed to take you from basics to mastery.',
  },
  {
    icon: BookCopy,
    title: 'Project-Driven Lessons',
    text: 'Learn practical concepts through realistic course modules and applied examples.',
  },
  {
    icon: Sparkles,
    title: 'AI Learning Assistant',
    text: 'Ask for recommendations, find answers, and navigate the platform instantly.',
  },
]

const testimonials = [
  {
    quote:
      'I switched careers in six months thanks to the clarity of the course flow and progress tracking.',
    name: 'Nina Patel',
    role: 'Frontend Developer',
  },
  {
    quote:
      'The UX and structure feel like a real learning product, not a static demo. Love it.',
    name: 'Jon Alvarez',
    role: 'Product Designer',
  },
  {
    quote:
      'The chatbot actually helped me discover which courses to start with for my level.',
    name: 'Sam Osei',
    role: 'CS Student',
  },
]

const HomePage = () => {
  const { isAuthenticated, user } = useAuth()

  return (
    <div>
      <section className="page-shell pt-12 md:pt-16">
        <div className="glass overflow-hidden p-6 md:p-10">
          <div className="grid items-center gap-8 md:grid-cols-2">
            <div className="max-w-3xl">
              <h1 className="mt-2 text-4xl font-extrabold leading-tight md:text-6xl">
                Learn at your pace with an integrated AI E-learning platform.
              </h1>
              <p className="mt-4 max-w-2xl text-base md:text-lg">
                Master practical skills through structured courses, interactive lesson pages,
                and dashboard-driven progress tracking powered by local storage.
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                <Link to="/courses" className="btn-primary">
                  Browse Courses <ArrowRight size={16} />
                </Link>
                {isAuthenticated ? (
                  <Link to="/dashboard" className="btn-secondary">
                    Continue as {user.name}
                  </Link>
                ) : (
                  <Link to="/signup" className="btn-secondary">
                    Create Account
                  </Link>
                )}
              </div>
            </div>

            <div className="relative">
              <div className="absolute -inset-4 -z-10 rounded-3xl bg-gradient-to-tr from-brand-100/70 to-accent-100/70 blur-2xl" />
              <img
                src="/herobgimg.jpg"
                alt="E-learning hero"
                className="h-[300px] w-full rounded-2xl object-cover shadow-glass md:h-[360px]"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="page-shell mt-10 grid gap-4 md:grid-cols-3">
        {features.map((feature) => {
          const Icon = feature.icon

          return (
            <article key={feature.title} className="glass p-5">
              <div className="mb-3 inline-flex rounded-xl bg-brand-100 p-2 text-brand-700">
                <Icon size={18} />
              </div>
              <h2 className="text-xl font-bold">{feature.title}</h2>
              <p className="mt-2 text-sm">{feature.text}</p>
            </article>
          )
        })}
      </section>

      <section className="page-shell mt-10">
        <div className="glass p-6 md:p-8">
          <div className="mb-5 flex items-end justify-between gap-4">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-brand-700">
                Testimonials
              </p>
              <h2 className="mt-2 text-2xl font-bold md:text-3xl">What learners are saying</h2>
            </div>
            <Link to="/courses" className="text-sm font-semibold text-brand-700 hover:underline">
              See all courses
            </Link>
          </div>
          <div className="grid gap-4 md:grid-cols-3">
            {testimonials.map((item) => (
              <article
                key={item.name}
                className="rounded-2xl border border-[color:var(--border)] bg-white/70 p-4 dark:bg-slate-900/70"
              >
                <p className="text-sm">“{item.quote}”</p>
                <p className="mt-4 font-semibold">{item.name}</p>
                <p className="text-xs text-[color:var(--muted)]">{item.role}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {!isAuthenticated && (
        <section className="page-shell mt-10">
          <div className="glass bg-hero-radial p-8 text-center md:p-10">
            <h2 className="text-3xl font-extrabold md:text-4xl">Start your next learning streak today.</h2>
            <p className="mx-auto mt-3 max-w-xl text-sm md:text-base">
              Join with a demo account or create your own profile. Every interaction is saved
              locally to simulate full product behavior.
            </p>
            <div className="mt-5 flex justify-center gap-3">
              <Link to="/login" className="btn-secondary">
                Login
              </Link>
              <Link to="/courses" className="btn-primary">
                Explore Tracks
              </Link>
            </div>
          </div>
        </section>
      )}
    </div>
  )
}

export default HomePage
