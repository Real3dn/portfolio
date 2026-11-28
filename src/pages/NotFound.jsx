import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <div className="min-h-screen pt-32 pb-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-4">
        <h1 className="text-4xl font-bold tracking-tight text-[var(--text-primary)]">
          Page not found
        </h1>
        <p className="text-[var(--text-secondary)]">
          The page you are looking for does not exist.
        </p>
        <Link to="/" className="inline-block text-sm font-semibold text-[var(--accent)] underline">
          Back to the homepage
        </Link>
      </div>
    </div>
  )
}
