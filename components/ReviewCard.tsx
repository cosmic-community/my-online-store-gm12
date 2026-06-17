'use client'

import { motion } from 'framer-motion'
import { Review } from '@/types'
import { getMetafieldValue } from '@/lib/cosmic'
import StarRating from '@/components/StarRating'

interface ReviewCardProps {
  review: Review
  index?: number
}

export default function ReviewCard({ review, index = 0 }: ReviewCardProps) {
  const reviewerName = getMetafieldValue(review.metadata?.reviewer_name) || 'Anonymous'
  const title = getMetafieldValue(review.metadata?.review_title)
  const content = getMetafieldValue(review.metadata?.review_content)
  const product = review.metadata?.product

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.08 }}
      className="glass rounded-2xl p-6 h-full flex flex-col"
    >
      <StarRating rating={review.metadata?.rating} />
      {title && <h4 className="mt-3 font-semibold text-white">{title}</h4>}
      {content && <p className="mt-2 text-sm text-gray-400 flex-1">{content}</p>}
      <div className="mt-4 pt-4 border-t border-white/10 flex items-center justify-between">
        <span className="text-sm font-medium text-white">{reviewerName}</span>
        {product && (
          <span className="text-xs text-neon-cyan">
            {getMetafieldValue(product.metadata?.name) || product.title}
          </span>
        )}
      </div>
    </motion.div>
  )
}