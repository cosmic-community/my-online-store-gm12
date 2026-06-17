import CategoryCard from '@/components/CategoryCard'
import { getCategories } from '@/lib/cosmic'

export const metadata = {
  title: 'Categories | My Online Store',
  description: 'Explore our curated collections of premium sports gear.',
}

export default async function CategoriesPage() {
  const categories = await getCategories()

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-32 pb-20">
      <div className="mb-10">
        <h1 className="text-4xl md:text-5xl font-black text-white">
          Shop by <span className="neon-text">Category</span>
        </h1>
        <p className="mt-2 text-gray-400">Discover collections built for every kind of athlete.</p>
      </div>

      {categories.length === 0 ? (
        <div className="glass rounded-2xl p-16 text-center text-gray-400">
          No categories available.
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {categories.map((category, i) => (
            <CategoryCard key={category.id} category={category} index={i} />
          ))}
        </div>
      )}
    </div>
  )
}