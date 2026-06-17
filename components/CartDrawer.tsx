'use client'

import { AnimatePresence, motion } from 'framer-motion'
import { useCart } from '@/lib/cart-context'
import { getMetafieldValue, getNumericValue } from '@/lib/cosmic'

export default function CartDrawer() {
  const { items, isOpen, closeCart, removeItem, updateQuantity } = useCart()

  const total = items.reduce((sum, item) => {
    const price = item.product.metadata?.sale_price
      ? getNumericValue(item.product.metadata.sale_price)
      : getNumericValue(item.product.metadata?.price)
    return sum + price * item.quantity
  }, 0)

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeCart}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50"
          />
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 30, stiffness: 300 }}
            className="fixed top-0 right-0 bottom-0 w-full max-w-md glass-strong z-50 flex flex-col"
          >
            <div className="flex items-center justify-between p-6 border-b border-white/10">
              <h2 className="text-xl font-bold text-white">Your Cart</h2>
              <button
                onClick={closeCart}
                className="p-2 hover:bg-white/10 rounded-full transition-colors"
                aria-label="Close cart"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-6">
              {items.length === 0 ? (
                <div className="text-center py-20 text-gray-400">
                  <p>Your cart is empty</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {items.map((item) => {
                    const name = getMetafieldValue(item.product.metadata?.name) || item.product.title
                    const price = item.product.metadata?.sale_price
                      ? getNumericValue(item.product.metadata.sale_price)
                      : getNumericValue(item.product.metadata?.price)
                    const image = item.product.metadata?.featured_image
                    return (
                      <div key={item.product.id} className="flex gap-4 glass rounded-xl p-3">
                        {image && (
                          <img
                            src={`${image.imgix_url}?w=160&h=160&fit=crop&auto=format,compress`}
                            alt={name}
                            width={80}
                            height={80}
                            className="w-20 h-20 rounded-lg object-cover"
                          />
                        )}
                        <div className="flex-1 min-w-0">
                          <h4 className="font-medium text-white truncate">{name}</h4>
                          {item.size && <p className="text-xs text-gray-400">Size: {item.size}</p>}
                          <p className="text-sm font-semibold text-neon-cyan mt-1">${price.toFixed(2)}</p>
                          <div className="flex items-center gap-2 mt-2">
                            <button
                              onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                              className="w-6 h-6 glass rounded flex items-center justify-center text-white hover:bg-white/10"
                            >
                              −
                            </button>
                            <span className="text-sm text-white w-6 text-center">{item.quantity}</span>
                            <button
                              onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                              className="w-6 h-6 glass rounded flex items-center justify-center text-white hover:bg-white/10"
                            >
                              +
                            </button>
                          </div>
                        </div>
                        <button
                          onClick={() => removeItem(item.product.id)}
                          className="text-gray-500 hover:text-neon-pink transition-colors"
                          aria-label="Remove item"
                        >
                          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                          </svg>
                        </button>
                      </div>
                    )
                  })}
                </div>
              )}
            </div>

            {items.length > 0 && (
              <div className="p-6 border-t border-white/10">
                <div className="flex items-center justify-between mb-4">
                  <span className="text-gray-400">Total</span>
                  <span className="text-2xl font-bold text-white">${total.toFixed(2)}</span>
                </div>
                <button className="w-full bg-neon-gradient text-white py-4 rounded-full font-semibold shadow-lg shadow-neon-purple/30">
                  Checkout
                </button>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}