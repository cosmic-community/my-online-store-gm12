import Hero from '@/components/Hero'
import ProductCard from '@/components/ProductCard'
import CategoryCard from '@/components/CategoryCard'
import ReviewCard from '@/components/ReviewCard'
import Newsletter from '@/components/Newsletter'
import Link from 'next/link'
import { getFeaturedProducts, getProducts, getCategories, getReviews } from '@/lib/cosmic'

export default async function HomePage() {
  const [featured, allProducts, categories, reviews] = await Promise.all([
    getFeaturedProducts(),
    getProducts(),
    getCategories(),
    getReviews(),
  ])

  const displayProducts = featured.length > 0 ? featured : allProducts.slice(0, 6)

  return (
    <>
      <Hero />

      {displayProducts.length > 0 && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 py-20">
          <div className="flex items-end justify-between mb-10">
            <div>
              <h2 className="text-3xl md:text-4xl font-black text-white">
                Featured <span className="neon-text">Gear</span>
              </h2>
              <p className="mt-2 text-gray-400">Hand-picked products for peak performance.</p>
            </div>
            <Link href="/shop" className="hidden sm:block text-sm text-neon-cyan hover:text-white transition-colors">
              View All →
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {displayProducts.map((product, i) => (
              <ProductCard key={product.id} product={product} index={i} />
            ))}
          </div>
        </section>
      )}

      {categories.length > 0 && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 py-20">
          <div className="mb-10 text-center">
            <h2 className="text-3xl md:text-4xl font-black text-white">
              Shop by <span className="neon-text">Category</span>
            </h2>
            <p className="mt-2 text-gray-400">Explore our curated collections.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {categories.map((category, i) => (
              <CategoryCard key={category.id} category={category} index={i} />
            ))}
          </div>
        </section>
      )}

      {reviews.length > 0 && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 py-20">
          <div className="mb-10 text-center">
            <h2 className="text-3xl md:text-4xl font-black text-white">
              What Our <span className="neon-text">Athletes</span> Say
            </h2>
            <p className="mt-2 text-gray-400">Real reviews from the community.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {reviews.slice(0, 6).map((review, i) => (
              <ReviewCard key={review.id} review={review} index={i} />
            ))}
          </div>
        </section>
      )}

      <Newsletter />
    </>
  )
}