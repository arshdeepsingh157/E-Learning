import { Link } from 'react-router-dom'

const NotFoundPage = () => {
  return (
    <section className="page-shell py-20">
      <div className="glass p-10 text-center">
        <p className="text-sm font-semibold uppercase tracking-[0.18em] text-brand-700">404</p>
        <h1 className="mt-2 text-4xl font-extrabold">Page not found</h1>
        <p className="mt-3">The page you are trying to access does not exist.</p>
        <Link to="/" className="btn-primary mt-6 inline-flex">
          Back to Home
        </Link>
      </div>
    </section>
  )
}

export default NotFoundPage
