import Link from 'next/link'
import { getAllAuthors, getMetafieldValue } from '@/lib/cosmic'

export const revalidate = 60

export default async function AuthorsPage() {
  const authors = await getAllAuthors()

  return (
    <div className="mx-auto max-w-content px-4 py-10 sm:px-6 lg:px-8">
      <header className="mb-10 text-center">
        <h1 className="mb-3 text-4xl font-extrabold text-ink">Authors</h1>
        <p className="text-lg text-ink-muted">Meet the writers behind the blog.</p>
      </header>

      {authors.length === 0 ? (
        <p className="py-20 text-center text-ink-muted">No authors found.</p>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {authors.map((author) => {
            const name = getMetafieldValue(author.metadata?.name) || author.title
            const bio = getMetafieldValue(author.metadata?.bio)
            const avatar = author.metadata?.avatar
            return (
              <Link
                key={author.id}
                href={`/authors/${author.slug}`}
                className="flex flex-col items-center rounded-xl border border-gray-200 bg-white p-6 text-center transition-shadow hover:shadow-lg"
              >
                {avatar ? (
                  <img
                    src={`${avatar.imgix_url}?w=160&h=160&fit=crop&auto=format,compress`}
                    alt={name}
                    width={80}
                    height={80}
                    className="mb-4 h-20 w-20 rounded-full object-cover"
                  />
                ) : (
                  <div className="mb-4 flex h-20 w-20 items-center justify-center rounded-full bg-gray-100 text-3xl">
                    👤
                  </div>
                )}
                <h2 className="mb-1 text-lg font-bold text-ink">{name}</h2>
                {bio && <p className="line-clamp-3 text-sm text-ink-muted">{bio}</p>}
              </Link>
            )
          })}
        </div>
      )}
    </div>
  )
}