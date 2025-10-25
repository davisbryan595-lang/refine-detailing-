"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { X, ChevronLeft, ChevronRight } from "lucide-react"
import Image from "next/image"

export default function Gallery() {
  const [selectedImage, setSelectedImage] = useState<number | null>(null)

  const galleryItems = [
    {
      before: "https://images.unsplash.com/photo-1552820728-8ac41f1ce891?w=400&h=400&fit=crop",
      after: "https://images.unsplash.com/photo-1487754180144-351b8e29f7ff?w=400&h=400&fit=crop",
      title: "Full Detail Transformation",
    },
    {
      before: "https://images.unsplash.com/photo-1489824904134-891ab64532f1?w=400&h=400&fit=crop",
      after: "https://images.unsplash.com/photo-1552820728-8ac41f1ce891?w=400&h=400&fit=crop",
      title: "Ceramic Coating Application",
    },
    {
      before: "https://images.unsplash.com/photo-1487754180144-351b8e29f7ff?w=400&h=400&fit=crop",
      after: "https://images.unsplash.com/photo-1489824904134-891ab64532f1?w=400&h=400&fit=crop",
      title: "Interior Deep Clean",
    },
    {
      before: "https://images.unsplash.com/photo-1552820728-8ac41f1ce891?w=400&h=400&fit=crop",
      after: "https://images.unsplash.com/photo-1487754180144-351b8e29f7ff?w=400&h=400&fit=crop",
      title: "Paint Protection Film",
    },
    {
      before: "https://images.unsplash.com/photo-1489824904134-891ab64532f1?w=400&h=400&fit=crop",
      after: "https://images.unsplash.com/photo-1552820728-8ac41f1ce891?w=400&h=400&fit=crop",
      title: "Wheel & Tire Detail",
    },
    {
      before: "https://images.unsplash.com/photo-1487754180144-351b8e29f7ff?w=400&h=400&fit=crop",
      after: "https://images.unsplash.com/photo-1489824904134-891ab64532f1?w=400&h=400&fit=crop",
      title: "Engine Bay Detailing",
    },
  ]

  return (
    <section id="gallery" className="py-20 px-4 md:px-8 bg-secondary/5">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Our Work</h2>
          <p className="text-lg text-foreground/70">Before & After transformations</p>
        </motion.div>

        {/* Masonry Gallery */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {galleryItems.map((item, i) => (
            <motion.div
              key={i}
              className="relative h-64 rounded-lg overflow-hidden cursor-pointer group"
              whileHover={{ scale: 1.05 }}
              onClick={() => setSelectedImage(i)}
            >
              <Image src={item.after || "/placeholder.svg"} alt={item.title} fill className="object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />

              {/* Hover text */}
              <motion.div className="absolute inset-0 flex items-end justify-start p-4 opacity-0 group-hover:opacity-100 transition-opacity">
                <div>
                  <p className="text-white font-semibold">{item.title}</p>
                  <p className="text-primary text-sm">Click to view</p>
                </div>
              </motion.div>

              {/* Light swipe effect */}
              <motion.div
                className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
                animate={{ x: ["-100%", "100%"] }}
                transition={{ duration: 3, repeat: Number.POSITIVE_INFINITY }}
              />
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {selectedImage !== null && (
          <motion.div
            className="fixed inset-0 bg-background/95 z-50 flex items-center justify-center p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedImage(null)}
          >
            <motion.div
              className="relative w-full max-w-2xl"
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.9 }}
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={() => setSelectedImage(null)}
                className="absolute -top-12 right-0 text-foreground hover:text-primary"
              >
                <X className="w-8 h-8" />
              </button>

              <div className="relative h-96 rounded-lg overflow-hidden">
                <Image
                  src={galleryItems[selectedImage].after || "/placeholder.svg"}
                  alt="Gallery item"
                  fill
                  className="object-cover"
                />
              </div>

              <p className="text-center mt-4 text-foreground/80">{galleryItems[selectedImage].title}</p>

              {/* Navigation */}
              <div className="flex justify-between mt-6">
                <motion.button
                  onClick={() => setSelectedImage((selectedImage - 1 + galleryItems.length) % galleryItems.length)}
                  className="p-2 bg-primary text-primary-foreground rounded-full hover:bg-primary/80"
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <ChevronLeft className="w-6 h-6" />
                </motion.button>

                <motion.button
                  onClick={() => setSelectedImage((selectedImage + 1) % galleryItems.length)}
                  className="p-2 bg-primary text-primary-foreground rounded-full hover:bg-primary/80"
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <ChevronRight className="w-6 h-6" />
                </motion.button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
