"use client"

import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { X } from "lucide-react"

export default function SpecialOffer() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(true), 10000)
    return () => clearTimeout(timer)
  }, [])

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          className="fixed inset-0 bg-background/80 backdrop-blur-sm z-40 flex items-center justify-center p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setIsVisible(false)}
        >
          <motion.div
            className="relative bg-secondary/80 border-2 border-primary/50 rounded-xl p-8 max-w-md backdrop-blur-md"
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setIsVisible(false)}
              className="absolute top-4 right-4 text-foreground/60 hover:text-foreground"
            >
              <X className="w-6 h-6" />
            </button>

            <motion.div
              animate={{ scale: [1, 1.1, 1] }}
              transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY }}
              className="text-4xl mb-4"
            >
              💥
            </motion.div>

            <h2 className="text-3xl font-bold mb-4 text-primary">Limited-Time Offer!</h2>

            <p className="text-lg mb-6 text-foreground/90">
              Get <span className="font-bold text-primary">10% OFF</span> your first full detail this week.
            </p>

            <div className="bg-background/50 rounded-lg p-4 mb-6 border border-primary/30">
              <p className="text-sm text-foreground/70 mb-2">Use code:</p>
              <p className="text-2xl font-bold text-primary tracking-widest">REFINED10</p>
            </div>

            <p className="text-sm text-foreground/70 mb-6">when booking your appointment</p>

            <div className="flex gap-4">
              <motion.button
                onClick={() => {
                  document.getElementById("booking")?.scrollIntoView({ behavior: "smooth" })
                  setIsVisible(false)
                }}
                className="flex-1 bg-primary text-primary-foreground py-3 rounded-lg font-semibold hover:bg-primary/90"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Book Now
              </motion.button>

              <motion.button
                onClick={() => setIsVisible(false)}
                className="flex-1 border-2 border-primary text-primary py-3 rounded-lg font-semibold hover:bg-primary/10"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Maybe Later
              </motion.button>
            </div>

            {/* Glow effect */}
            <motion.div
              className="absolute inset-0 rounded-xl bg-gradient-to-r from-primary/20 to-transparent"
              animate={{ opacity: [0.3, 0.6, 0.3] }}
              transition={{ duration: 3, repeat: Number.POSITIVE_INFINITY }}
              style={{ pointerEvents: "none" }}
            />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
