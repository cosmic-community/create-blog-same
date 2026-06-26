export default function Footer() {
  return (
    <footer className="border-t border-gray-200 bg-gray-50">
      <div className="mx-auto max-w-content px-4 py-10 sm:px-6 lg:px-8">
        <p className="text-center text-sm text-ink-muted">
          © {new Date().getFullYear()} Create blog same. Built with Next.js and Cosmic.
        </p>
      </div>
    </footer>
  )
}