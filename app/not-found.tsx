import Link from 'next/link'

export default function NotFound() {
  return (
    <div className="mx-auto flex max-w-content flex-col items-center px-4 py-24 text-center sm:px-6 lg:px-8">
      <div className="mb-4 text-6xl">🔍</div>
      <h1 className="mb-2 text-3xl font-extrabold text-ink">Page not found</h1>
      <p className="mb-6 text-lg text-ink-muted">
        The page you&apos;re looking for doesn&apos;t exist.
      </p>
      <Link
        href="/"
        className="inline-flex items-center rounded-lg bg-brand px-5 py-3 font-semibold text-white transition-colors hover:bg-brand-dark"
      >
        Back to home
      </Link>
    </div>
  )
}