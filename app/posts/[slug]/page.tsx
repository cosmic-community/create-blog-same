// app/posts/[slug]/page.tsx
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { getPostBySlug, getAllPosts, getMetafieldValue } from '@/lib/cosmic'
import { markdownToHtml } from '@/lib/markdown'
import { formatDate } from '@/lib/utils'
import CategoryBadge from '@/components/CategoryBadge'

export const revalidate = 60

export async function generateStaticParams() {
  const posts = await getAllPosts()
  return posts.map((post) => ({ slug: post.slug }))
}

export default async function PostPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const post = await getPostBySlug(slug)

  if (!post) {
    notFound()
  }

  const coverImage = post.metadata?.cover_image
  const category = post.metadata?.category
  const author = post.metadata?.author
  const title = getMetafieldValue(post.metadata?.title) || post.title
  const content = markdownToHtml(getMetafieldValue(post.metadata?.content))
  const excerpt = getMetafieldValue(post.metadata?.excerpt)
  const date = formatDate(post.metadata?.published_date || post.created_at)

  return (
    <article className="mx-auto max-w-3xl px-4 py-10 sm:px-6 lg:px-8">
      <Link
        href="/"
        className="mb-6 inline-flex items-center gap-1 text-sm font-medium text-brand transition-colors hover:text-brand-dark"
      >
        ← Back to all posts
      </Link>

      <div className="mb-4">
        <CategoryBadge category={category} />
      </div>

      <h1 className="mb-4 text-3xl font-extrabold leading-tight text-ink sm:text-4xl">
        {title}
      </h1>

      {excerpt && <p className="mb-6 text-lg text-ink-muted">{excerpt}</p>}

      <div className="mb-8 flex items-center gap-3 border-b border-gray-200 pb-6 text-sm text-ink-muted">
        {author && (
          <Link href={`/authors/${author.slug}`} className="flex items-center gap-3 group">
            {author.metadata?.avatar ? (
              <img
                src={`${author.metadata.avatar.imgix_url}?w=96&h=96&fit=crop&auto=format,compress`}
                alt={getMetafieldValue(author.metadata?.name) || author.title}
                width={48}
                height={48}
                className="h-12 w-12 rounded-full object-cover"
              />
            ) : null}
            <span className="font-semibold text-ink transition-colors group-hover:text-brand">
              {getMetafieldValue(author.metadata?.name) || author.title}
            </span>
          </Link>
        )}
        {date && <span>· {date}</span>}
      </div>

      {coverImage && (
        <img
          src={`${coverImage.imgix_url}?w=1600&h=900&fit=crop&auto=format,compress`}
          alt={title}
          width={800}
          height={450}
          className="mb-8 w-full rounded-2xl object-cover"
        />
      )}

      {content && (
        <div
          className="prose prose-lg max-w-none prose-headings:text-ink prose-a:text-brand prose-img:rounded-xl"
          dangerouslySetInnerHTML={{ __html: content }}
        />
      )}
    </article>
  )
}