import Link from 'next/link'
import type { Post } from '@/types'
import { getMetafieldValue } from '@/lib/cosmic'
import { formatDate } from '@/lib/utils'
import CategoryBadge from '@/components/CategoryBadge'

interface PostCardProps {
  post: Post
}

export default function PostCard({ post }: PostCardProps) {
  const coverImage = post.metadata?.cover_image
  const category = post.metadata?.category
  const author = post.metadata?.author
  const excerpt = getMetafieldValue(post.metadata?.excerpt)
  const title = getMetafieldValue(post.metadata?.title) || post.title
  const date = formatDate(post.metadata?.published_date || post.created_at)

  return (
    <article className="group flex flex-col overflow-hidden rounded-xl border border-gray-200 bg-white transition-shadow hover:shadow-lg">
      <Link href={`/posts/${post.slug}`} className="block overflow-hidden">
        {coverImage ? (
          <img
            src={`${coverImage.imgix_url}?w=800&h=400&fit=crop&auto=format,compress`}
            alt={title}
            width={400}
            height={200}
            className="h-48 w-full object-cover transition-transform duration-300 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-48 w-full items-center justify-center bg-gray-100 text-4xl">
            📝
          </div>
        )}
      </Link>
      <div className="flex flex-1 flex-col p-5">
        <div className="mb-3">
          <CategoryBadge category={category} />
        </div>
        <h3 className="mb-2 text-lg font-bold leading-snug text-ink">
          <Link href={`/posts/${post.slug}`} className="transition-colors hover:text-brand">
            {title}
          </Link>
        </h3>
        {excerpt && (
          <p className="mb-4 line-clamp-3 flex-1 text-sm text-ink-muted">{excerpt}</p>
        )}
        <div className="mt-auto flex items-center gap-3 pt-2 text-sm text-ink-muted">
          {author && (
            <>
              {author.metadata?.avatar ? (
                <img
                  src={`${author.metadata.avatar.imgix_url}?w=64&h=64&fit=crop&auto=format,compress`}
                  alt={getMetafieldValue(author.metadata?.name) || author.title}
                  width={32}
                  height={32}
                  className="h-8 w-8 rounded-full object-cover"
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