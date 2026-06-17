// app/products/[slug]/page.tsx
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { getProduct, getProducts, getReviewsForProduct } from '@/lib/cosmic'
import { getMetafieldValue, getNumericValue } from '@/lib/cosmic'
import AddToCartButton from '@/components/AddToCartButton'
import ReviewCard from '@/components/ReviewCard'
import ProductCard from '@/components/ProductCard'
import StarRating from '@/components/StarRating'
import { Product } from '@/types'

export default async function ProductPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const product = await getProduct(slug)

  if (!product) {
    notFound()
  }

  const reviews = await getReviewsForProduct(product.id)
  const allProducts = await getProducts()

  const name = getMetafieldValue(product.metadata?.name) || product.title
  const description = getMetafieldValue(product.metadata?.description)
  const price = getNumericValue(product.metadata?.price)
  const salePrice = product.metadata?.sale_price ? getNumericValue(product.metadata.sale_price) : 0
  const image = product.metadata?.featured_image
  const gallery = product.metadata?.gallery || []
  const inventoryStatus = getMetafieldValue(product.metadata?.inventory_status)
  const category = product.metadata?.category

  const related = allProducts
    .filter((p: Product) => p.id !== product.id && p.metadata?.category?.id === category?.id)
    .slice(0, 3)

  const avgRating =
    reviews.length > 0
      ? reviews.reduce((sum, r) => sum + getNumericValue(r.metadata?.rating), 0) / reviews.length
      : 0

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-32 pb-20">
      <Link href="/shop" className="inline-flex items-center gap-2 text-sm text-gray-400 hover:text-white mb-8 transition-colors">
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
        </svg>
        Back to Shop
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        <div className="space-y-4">
          <div className="glass rounded-2xl overflow-hidden aspect-square">
            {image && (
              <img
                src={`${image.imgix_url}?w=1200&h=1200&fit=crop&auto=format,compress`}
                alt={name}
                width={600}
                height={600}
                className="w-full h-full object-cover"
              />
            )}
          </div>
          {gallery.length > 0 && (
            <div className="grid grid-cols-4 gap-3">
              {gallery.slice(0, 4).map((img, i) => (
                <div key={i} className="glass rounded-xl overflow-hidden aspect-square">
                  <img
                    src={`${img.imgix_url}?w=300&h=300&fit=crop&auto=format,compress`}
                    alt={`${name} view ${i + 1}`}
                    width={150}
                    height={150}
                    className="w-full h-full object-cover"
                  />
                </div>
              ))}
            </div>
          )}
        </div>

        <div>
          {category && (
            <p className="text-sm text-neon-cyan font-medium uppercase tracking-wider mb-2">
              {getMetafieldValue(category.metadata?.name) || category.title}
            </p>
          )}
          <h1 className="text-3xl md:text-4xl font-black text-white">{name}</h1>

          {reviews.length > 0 && (
            <div className="flex items-center gap-3 mt-3">
              <StarRating rating={avgRating} />
              <span className="text-sm text-gray-400">{reviews.length} reviews</span>
            </div>
          )}

          <div className="mt-5 flex items-center gap-3">
            {salePrice > 0 ? (
              <>
                <span className="text-3xl font-bold text-white">${salePrice.toFixed(2)}</span>
                <span className="text-xl text-gray-500 line-through">${price.toFixed(2)}</span>
                <span className="bg-neon-pink text-white text-xs font-bold px-3 py-1 rounded-full">SALE</span>
              </>
            ) : (
              <span className="text-3xl font-bold text-white">${price.toFixed(2)}</span>
            )}
          </div>

          {inventoryStatus && (
            <p className="mt-3 inline-block glass px-4 py-1.5 rounded-full text-sm text-white">
              {inventoryStatus}
            </p>
          )}

          {description && (
            <div className="mt-6 text-gray-300 leading-relaxed">{description}</div>
          )}

          <div className="mt-8">
            <AddToCartButton product={product} />
          </div>
        </div>
      </div>

      {reviews.length > 0 && (
        <section className="mt-20">
          <h2 className="text-2xl md:text-3xl font-black text-white mb-8">
            Customer <span className="neon-text">Reviews</span>
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {reviews.map((review, i) => (
              <ReviewCard key={review.id} review={review} index={i} />
            ))}
          </div>
        </section>
      )}

      {related.length > 0 && (
        <section className="mt-20">
          <h2 className="text-2xl md:text-3xl font-black text-white mb-8">
            You Might Also <span className="neon-text">Like</span>
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {related.map((p, i) => (
              <ProductCard key={p.id} product={p} index={i} />
            ))}
          </div>
        </section>
      )}
    </div>
  )
}