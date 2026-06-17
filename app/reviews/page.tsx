import ReviewCard from '@/components/ReviewCard'
import { getReviews } from '@/lib/cosmic'

export const metadata = {
  title: 'Reviews | My Online Store',
  description: 'See what our community of athletes has to say.',
}

export default async function ReviewsPage() {
  const reviews = await getReviews()

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-32 pb-20">
      <div className="mb-10 text-center">
        <h1 className="text-4xl md:text-5xl font-black text-white">
          Customer <span className="neon-text">Reviews</span>
        </h1>
        <p className="mt-2 text-gray-400">Real stories from real athletes.</p>
      </div>

      {reviews.length === 0 ? (
        <div className="glass rounded-2xl p-16 text-center text-gray-400">
          No reviews yet.
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {reviews.map((review, i) => (
            <ReviewCard key={review.id} review={review} index={i} />
          ))}
        </div>
      )}
    </div>
  )
}