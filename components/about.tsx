"use client"

import { motion } from "framer-motion"
import Image from "next/image"

export default function About() {
  const stats = [
    { number: "100+", label: "Cars Detailed" },
    { number: "5+", label: "Years Experience" },
    { number: "20mi", label: "Service Radius" },
  ]

  return (
    <section className="py-20 px-4 md:px-8 bg-secondary/5">
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left: Image */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="relative h-96 rounded-lg overflow-hidden"
          >
            <Image
              src="https://images.unsplash.com/photo-1487754180144-351b8e29f7ff?w=600&h=600&fit=crop"
              alt="Professional detailing work"
              fill
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background/40 to-transparent" />
          </motion.div>

          {/* Right: Content */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6">About Refined Mobile Detailing</h2>
            <p className="text-lg text-foreground/80 mb-8 leading-relaxed">
              We are dedicated to bringing the highest level of automotive care directly to your doorstep. With over 5
              years of experience in mobile detailing, we've perfected the art of transforming vehicles into
              showroom-quality masterpieces.
            </p>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-6 mb-8">
              {stats.map((stat, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: i * 0.1 }}
                  viewport={{ once: true }}
                  className="text-center"
                >
                  <div className="text-3xl font-bold text-primary mb-2">{stat.number}</div>
                  <div className="text-sm text-foreground/60">{stat.label}</div>
                </motion.div>
              ))}
            </div>

            <p className="text-foreground/70">
              Mobile Service Excellence - We come to you, equipped with professional-grade tools and premium products.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
