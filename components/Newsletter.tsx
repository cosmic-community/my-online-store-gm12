'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'

export default function Newsletter() {
  const [email, setEmail] = useState('')
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (email.trim()) {
      setSubmitted(true)
      setEmail('')
    }
  }

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 py-20">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="glass-strong rounded-3xl p-10 md:p-16 text-center relative overflow-hidden"
      >
        <div className="absolute inset-0 bg-gradient-radial from-neon-purple/20 to-transparent pointer-events-none" />
        <div className="relative z-10">
          <h2 className="text-3xl md:text-4xl font-black text-white">
            Join the <span className="neon-text">Movement</span>
          </h2>
          <p className="mt-3 text-gray-300 max-w-xl mx-auto">
            Subscribe for exclusive drops, early access, and members-only offers.
          </p>
          {submitted ? (
            <motion.p
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              className="mt-8 text-neon-cyan font-semibold"
            >
              🎉 Thanks for subscribing!
            </motion.p>
          ) : (
            <form onSubmit={handleSubmit} className="mt-8 flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                required
                className="flex-1 glass rounded-full px-6 py-3.5 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-neon-cyan/50"
              />
              <motion.button
                type="submit"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-neon-gradient text-white px-8 py-3.5 rounded-full font-semibold whitespace-nowrap"
              >
                Subscribe
              </motion.button>
            </form>
          )}
        </div>
      </motion.div>
    </section>
  )
}