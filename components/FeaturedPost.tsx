import Link from 'next/link'
import type { Post } from '@/types'
import { getMetafieldValue } from '@/lib/cosmic'
import { formatDate } from '@/lib/utils'
import CategoryBadge from '@/components/CategoryBadge'

interface FeaturedPostProps {
  post: Post
}

export default function FeaturedPost({ post }: FeaturedPostProps) {
  const coverImage = post.metadata?.cover_image
  const category = post.metadata?.category
  const author = post.metadata?.author
  const excerpt = getMetafieldValue(post.metadata?.excerpt)
  const title = getMetafieldValue(post.metadata?.title) || post.title
  const date = formatDate(post.metadata?.published_date || post.created_at)

  return (
    <article className="grid gap-8 overflow-hidden rounded-2xl border border-gray-200 bg-white lg:grid-cols-2">
      <Link href={`/posts/${post.slug}`} className="block overflow-hidden">
        {coverImage ? (
          <img
            src={`${coverImage.imgix_url}?w=1200&h=800&fit=crop&auto=format,compress`}
            alt={title}
            width={600}
            height={400}
            className="h-64 w-full object-cover lg:h-full"
          />
        ) : (
          <div className="flex h-64 w-full items-center justify-center bg-gray-100 text-6xl lg:h-full">
            📝
          </div>
        )}
      </Link>
      <div className="flex flex-col justify-center p-6 lg:p-10">
        <div className="mb-4">
          <CategoryBadge category={category} />
        </div>
        <h2 className="mb-4 text-2xl font-extrabold leading-tight text-ink lg:text-3xl">
          <Link href={`/posts/${post.slug}`} className="transition-colors hover:text-brand">
            {title}
          </Link>
        </h2>
        {excerpt && <p className="mb-6 text-base text-ink-muted">{excerpt}</p>}
        <div className="flex items-center gap-3 text-sm text-ink-muted">
          {author && (
            <>
              {author.metadata?.avatar ? (
                <img
                  src={`${author.metadata.avatar.imgix_url}?w=80&h=80&fit=crop&auto=format,compress`}
                  alt={getMetafieldValue(author.metadata?.name) || author.title}
                  width={40}
                  height={40}
                  className="h-10 w-10 rounded-full object-cover"
                />
              ) : null}
              <span className="font-medium text-ink">
                {getMetafieldValue(author.metadata?.name) || author.title}
              </span>
            </>
          )}
          {date && <span>· {date}</span>}
        </div>
      </div>
    </article>
  )
}