'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { Product } from '@/types'
import { getMetafieldValue, getNumericValue } from '@/lib/cosmic'

interface ProductCardProps {
  product: Product
  index?: number
}

export default function ProductCard({ product, index = 0 }: ProductCardProps) {
  const name = getMetafieldValue(product.metadata?.name) || product.title
  const price = getNumericValue(product.metadata?.price)
  const salePrice = product.metadata?.sale_price ? getNumericValue(product.metadata.sale_price) : 0
  const image = product.metadata?.featured_image
  const inventoryStatus = getMetafieldValue(product.metadata?.inventory_status)
  const category = product.metadata?.category

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.05 }}
    >
      <Link href={`/products/${product.slug}`}>
        <motion.div
          whileHover={{ y: -8, rotateX: 4, rotateY: -4 }}
          transition={{ type: 'spring', stiffness: 300 }}
          className="group glass rounded-2xl overflow-hidden relative"
          style={{ transformStyle: 'preserve-3d', perspective: 1000 }}
        >
          <div className="relative aspect-square overflow-hidden bg-card">
            {image && (
              <img
                src={`${image.imgix_url}?w=600&h=600&fit=crop&auto=format,compress`}
                alt={name}
                width={300}
                height={300}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              />
            )}
            {salePrice > 0 && (
              <span className="absolute top-3 left-3 bg-neon-pink text-white text-xs font-bold px-3 py-1 rounded-full">
                SALE
              </span>
            )}
            {inventoryStatus && (
              <span className="absolute top-3 right-3 glass-strong text-xs font-medium px-3 py-1 rounded-full text-white">
                {inventoryStatus}
              </span>
            )}
          </div>
          <div className="p-5">
            {category && (
              <p className="text-xs text-neon-cyan font-medium uppercase tracking-wider mb-1">
                {getMetafieldValue(category.metadata?.name) || category.title}
              </p>
            )}
            <h3 className="font-semibold text-white truncate group-hover:text-neon-cyan transition-colors">
              {name}
            </h3>
            <div className="mt-2 flex items-center gap-2">
              {salePrice > 0 ? (
                <>
                  <span className="text-lg font-bold text-white">${salePrice.toFixed(2)}</span>
                  <span className="text-sm text-gray-500 line-through">${price.toFixed(2)}</span>
                </>
              ) : (
                <span className="text-lg font-bold text-white">${price.toFixed(2)}</span>
              )}
            </div>
          </div>
        </motion.div>
      </Link>
    </motion.div>
  )
}