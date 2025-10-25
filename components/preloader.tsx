"use client"

import { motion } from "framer-motion"
import Image from "next/image"

export default function Preloader() {
  return (
    <motion.div
      className="fixed inset-0 bg-background flex items-center justify-center z-50"
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="relative w-48 h-48">
        <motion.div
          className="absolute inset-0 flex items-center justify-center"
          animate={{ scale: [1, 1.05, 1] }}
          transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY }}
        >
          <Image
            src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/refined-tnCmTXAM37qNpxOa3DaBvqJzgOyU7Q.jpg"
            alt="Refined Mobile Detailing Logo"
            width={200}
            height={200}
            className="w-full h-full object-contain"
          />
        </motion.div>

        {/* Shine streak effect */}
        <motion.div
          className="absolute inset-0 bg-gradient-to-r from-transparent via-primary/30 to-transparent"
          animate={{ x: ["-100%", "100%"] }}
          transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY }}
          style={{ skewX: "-20deg" }}
        />
      </div>

      <motion.p
        className="absolute bottom-20 text-primary text-lg font-light tracking-widest"
        animate={{ opacity: [0.5, 1, 0.5] }}
        transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY }}
      >
        Polishing your experience…
      </motion.p>
    </motion.div>
  )
}
