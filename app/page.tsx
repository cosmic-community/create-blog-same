import { getAllPosts, getAllCategories } from '@/lib/cosmic'
import FeaturedPost from '@/components/FeaturedPost'
import PostCard from '@/components/PostCard'
import CategoryBadge from '@/components/CategoryBadge'

export const revalidate = 60

export default async function HomePage() {
  const [posts, categories] = await Promise.all([
    getAllPosts(),
    getAllCategories(),
  ])

  const featured = posts[0]
  const rest = posts.slice(1)

  return (
    <div className="mx-auto max-w-content px-4 py-10 sm:px-6 lg:px-8">
      <section className="mb-10 text-center">
        <h1 className="mb-3 text-4xl font-extrabold tracking-tight text-ink sm:text-5xl">
          The Blog
        </h1>
        <p className="mx-auto max-w-2xl text-lg text-ink-muted">
          Tutorials, comparisons, and insights on building with modern frameworks
          and headless CMS architecture.
        </p>
      </section>

      {categories.length > 0 && (
        <div className="mb-10 flex flex-wrap justify-center gap-3">
          {categories.map((category) => (
            <CategoryBadge key={category.id} category={category} />
          ))}
        </div>
      )}

      {posts.length === 0 ? (
        <p className="py-20 text-center text-ink-muted">No posts found.</p>
      ) : (
        <>
          {featured && (
            <section className="mb-12">
              <FeaturedPost post={featured} />
            </section>
          )}

          {rest.length > 0 && (
            <section className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {rest.map((post) => (
                <PostCard key={post.id} post={post} />
              ))}
            </section>
          )}
        </>
      )}
    </div>
  )
}