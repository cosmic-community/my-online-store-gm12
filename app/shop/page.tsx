import ShopClient from '@/components/ShopClient'
import { getProducts, getCategories } from '@/lib/cosmic'

export const metadata = {
  title: 'Shop | My Online Store',
  description: 'Browse our full collection of premium sports gear.',
}

export default async function ShopPage() {
  const [products, categories] = await Promise.all([getProducts(), getCategories()])

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-32 pb-20">
      <div className="mb-10">
        <h1 className="text-4xl md:text-5xl font-black text-white">
          The <span className="neon-text">Collection</span>
        </h1>
        <p className="mt-2 text-gray-400">Engineered for performance, built for the bold.</p>
      </div>
      <ShopClient products={products} categories={categories} />
    </div>
  )
}