import Link from 'next/link'

export default function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-gray-200 bg-white/90 backdrop-blur">
      <div className="mx-auto flex max-w-content items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-2">
          <span className="text-2xl">📝</span>
          <span className="text-xl font-bold tracking-tight text-ink">Create blog same</span>
        </Link>
        <nav className="flex items-center gap-6 text-sm font-medium text-ink-muted">
          <Link href="/" className="transition-colors hover:text-brand">
            Home
          </Link>
          <Link href="/authors" className="transition-colors hover:text-brand">
            Authors
          </Link>
        </nav>
      </div>
    </header>
  )
}