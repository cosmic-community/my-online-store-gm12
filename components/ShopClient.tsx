'use client'

import { useState, useMemo } from 'react'
import { motion } from 'framer-motion'
import { Product, Category } from '@/types'
import { getMetafieldValue, getNumericValue } from '@/lib/cosmic'
import ProductCard from '@/components/ProductCard'

interface ShopClientProps {
  products: Product[]
  categories: Category[]
}

type SortOption = 'newest' | 'price-low' | 'price-high' | 'name'

export default function ShopClient({ products, categories }: ShopClientProps) {
  const [search, setSearch] = useState('')
  const [selectedCategory, setSelectedCategory] = useState<string>('all')
  const [sort, setSort] = useState<SortOption>('newest')
  const [maxPrice, setMaxPrice] = useState<number>(1000)

  const filtered = useMemo(() => {
    let result = [...products]

    if (search.trim()) {
      const q = search.toLowerCase()
      result = result.filter((p) => {
        const name = (getMetafieldValue(p.metadata?.name) || p.title).toLowerCase()
        return name.includes(q)
      })
    }

    if (selectedCategory !== 'all') {
      result = result.filter((p) => p.metadata?.category?.id === selectedCategory)
    }

    result = result.filter((p) => {
      const price = p.metadata?.sale_price
        ? getNumericValue(p.metadata.sale_price)
        : getNumericValue(p.metadata?.price)
      return price <= maxPrice
    })

    result.sort((a, b) => {
      const priceA = getNumericValue(a.metadata?.price)
      const priceB = getNumericValue(b.metadata?.price)
      const nameA = getMetafieldValue(a.metadata?.name) || a.title
      const nameB = getMetafieldValue(b.metadata?.name) || b.title

      switch (sort) {
        case 'price-low':
          return priceA - priceB
        case 'price-high':
          return priceB - priceA
        case 'name':
          return nameA.localeCompare(nameB)
        default:
          return new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
      }
    })

    return result
  }, [products, search, selectedCategory, sort, maxPrice])

  return (
    <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
      <aside className="lg:col-span-1 space-y-6">
        <div className="glass rounded-2xl p-5">
          <label className="block text-sm font-medium text-white mb-2">Search</label>
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search products..."
            className="w-full bg-card rounded-lg px-4 py-2.5 text-sm text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-neon-cyan/50"
          />
        </div>

        <div className="glass rounded-2xl p-5">
          <label className="block text-sm font-medium text-white mb-3">Category</label>
          <div className="space-y-2">
            <button
              onClick={() => setSelectedCategory('all')}
              className={`block w-full text-left text-sm px-3 py-2 rounded-lg transition-colors ${
                selectedCategory === 'all' ? 'bg-neon-gradient text-white' : 'text-gray-300 hover:bg-white/5'
              }`}
            >
              All Categories
            </button>
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`block w-full text-left text-sm px-3 py-2 rounded-lg transition-colors ${
                  selectedCategory === cat.id ? 'bg-neon-gradient text-white' : 'text-gray-300 hover:bg-white/5'
                }`}
              >
                {getMetafieldValue(cat.metadata?.name) || cat.title}
              </button>
            ))}
          </div>
        </div>

        <div className="glass rounded-2xl p-5">
          <label className="block text-sm font-medium text-white mb-3">
            Max Price: ${maxPrice}
          </label>
          <input
            type="range"
            min="0"
            max="1000"
            step="10"
            value={maxPrice}
            onChange={(e) => setMaxPrice(Number(e.target.value))}
            className="w-full accent-neon-cyan"
          />
        </div>
      </aside>

      <div className="lg:col-span-3">
        <div className="flex items-center justify-between mb-6">
          <p className="text-sm text-gray-400">{filtered.length} products</p>
          <select
            value={sort}
            onChange={(e) => setSort(e.target.value as SortOption)}
            className="glass rounded-lg px-4 py-2 text-sm text-white focus:outline-none"
          >
            <option value="newest" className="bg-card">Newest</option>
            <option value="price-low" className="bg-card">Price: Low to High</option>
            <option value="price-high" className="bg-card">Price: High to Low</option>
            <option value="name" className="bg-card">Name</option>
          </select>
        </div>

        {filtered.length === 0 ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="glass rounded-2xl p-16 text-center text-gray-400"
          >
            No products match your filters.
          </motion.div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
            {filtered.map((product, i) => (
              <ProductCard key={product.id} product={product} index={i} />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}