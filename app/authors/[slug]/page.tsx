// app/authors/[slug]/page.tsx
import { notFound } from 'next/navigation'
import Link from 'next/link'
import {
  getAuthorBySlug,
  getPostsByAuthor,
  getAllAuthors,
  getMetafieldValue,
} from '@/lib/cosmic'
import PostCard from '@/components/PostCard'

export const revalidate = 60

export async function generateStaticParams() {
  const authors = await getAllAuthors()
  return authors.map((author) => ({ slug: author.slug }))
}

export default async function AuthorPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const author = await getAuthorBySlug(slug)

  if (!author) {
    notFound()
  }

  const posts = await getPostsByAuthor(author.id)
  const name = getMetafieldValue(author.metadata?.name) || author.title
  const bio = getMetafieldValue(author.metadata?.bio)
  const avatar = author.metadata?.avatar

  return (
    <div className="mx-auto max-w-content px-4 py-10 sm:px-6 lg:px-8">
      <Link
        href="/authors"
        className="mb-6 inline-flex items-center gap-1 text-sm font-medium text-brand transition-colors hover:text-brand-dark"
      >
        ← All authors
      </Link>

      <header className="mb-10 flex flex-col items-center text-center">
        {avatar ? (
          <img
            src={`${avatar.imgix_url}?w=240&h=240&fit=crop&auto=format,compress`}
            alt={name}
            width={120}
            height={120}
            className="mb-4 h-28 w-28 rounded-full object-cover"
          />
        ) : (
          <div className="mb-4 flex h-28 w-28 items-center justify-center rounded-full bg-gray-100 text-5xl">
            👤
          </div>
        )}
        <h1 className="mb-2 text-3xl font-extrabold text-ink">{name}</h1>
        {bio && <p className="max-w-2xl text-lg text-ink-muted">{bio}</p>}
      </header>

      {posts.length > 0 && (
        <h2 className="mb-6 text-xl font-bold text-ink">Posts by {name}</h2>
      )}

      {posts.length === 0 ? (
        <p className="py-20 text-center text-ink-muted">No posts by this author yet.</p>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {posts.map((post) => (
            <PostCard key={post.id} post={post} />
          ))}
        </div>
      )}
    </div>
  )
}