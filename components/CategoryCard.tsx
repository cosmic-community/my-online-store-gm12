'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { Category } from '@/types'
import { getMetafieldValue } from '@/lib/cosmic'

interface CategoryCardProps {
  category: Category
  index?: number
}

export default function CategoryCard({ category, index = 0 }: CategoryCardProps) {
  const name = getMetafieldValue(category.metadata?.name) || category.title
  const description = getMetafieldValue(category.metadata?.description)
  const image = category.metadata?.category_image
  const accentColor = getMetafieldValue(category.metadata?.accent_color) || '#a855f7'

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
    >
      <Link href={`/categories/${category.slug}`}>
        <motion.div
          whileHover={{ y: -10, rotateX: 6 }}
          transition={{ type: 'spring', stiffness: 300 }}
          className="group relative h-64 rounded-2xl overflow-hidden"
          style={{ transformStyle: 'preserve-3d' }}
        >
          {image && (
            <img
              src={`${image.imgix_url}?w=800&h=600&fit=crop&auto=format,compress`}
              alt={name}
              width={400}
              height={300}
              className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
            />
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />
          <div
            className="absolute inset-0 opacity-0 group-hover:opacity-30 transition-opacity duration-300"
            style={{ background: `linear-gradient(135deg, ${accentColor}, transparent)` }}
          />
          <div className="absolute bottom-0 left-0 right-0 p-6">
            <h3 className="text-2xl font-black text-white mb-1">{name}</h3>
            {description && (
              <p className="text-sm text-gray-300 line-clamp-2">{description}</p>
            )}
            <div className="mt-3 flex items-center gap-2 text-sm font-medium" style={{ color: accentColor }}>
              Explore
              <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
              </svg>
            </div>
          </div>
        </motion.div>
      </Link>
    </motion.div>
  )
}