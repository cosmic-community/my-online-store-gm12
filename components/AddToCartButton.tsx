'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Product } from '@/types'
import { useCart } from '@/lib/cart-context'
import { getMetafieldValue } from '@/lib/cosmic'

interface AddToCartButtonProps {
  product: Product
}

export default function AddToCartButton({ product }: AddToCartButtonProps) {
  const { addItem } = useCart()
  const sizes = product.metadata?.available_sizes || []
  const colors = product.metadata?.available_colors || []
  const [selectedSize, setSelectedSize] = useState<string>('')
  const [selectedColor, setSelectedColor] = useState<string>('')

  return (
    <div className="space-y-6">
      {sizes.length > 0 && (
        <div>
          <p className="text-sm font-medium text-white mb-3">Size</p>
          <div className="flex flex-wrap gap-2">
            {sizes.map((size) => (
              <button
                key={size}
                onClick={() => setSelectedSize(size)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                  selectedSize === size
                    ? 'bg-neon-gradient text-white'
                    : 'glass text-gray-300 hover:text-white'
                }`}
              >
                {size}
              </button>
            ))}
          </div>
        </div>
      )}

      {colors.length > 0 && (
        <div>
          <p className="text-sm font-medium text-white mb-3">Color</p>
          <div className="flex flex-wrap gap-2">
            {colors.map((color) => (
              <button
                key={color}
                onClick={() => setSelectedColor(color)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                  selectedColor === color
                    ? 'bg-neon-gradient text-white'
                    : 'glass text-gray-300 hover:text-white'
                }`}
              >
                {color}
              </button>
            ))}
          </div>
        </div>
      )}

      <motion.button
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        onClick={() => addItem(product, selectedSize, selectedColor)}
        className="w-full bg-neon-gradient text-white py-4 rounded-full font-semibold text-sm tracking-wide shadow-lg shadow-neon-purple/30"
      >
        Add to Cart — ${getMetafieldValue(product.metadata?.sale_price) || getMetafieldValue(product.metadata?.price)}
      </motion.button>
    </div>
  )
}