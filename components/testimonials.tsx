"use client"

import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { ChevronLeft, ChevronRight, Star } from "lucide-react"
import Image from "next/image"

export default function Testimonials() {
  const [current, setCurrent] = useState(0)
  const [autoplay, setAutoplay] = useState(true)

  const testimonials = [
    {
      name: "Michael Johnson",
      role: "Car Enthusiast",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop",
      text: "Refined Mobile Detailing transformed my car! The attention to detail is incredible. They came to my house with professional equipment and completely restored my car's shine. Highly recommend!",
      rating: 5,
      service: "Full Detail Package",
      date: "2 months ago",
    },
    {
      name: "Sarah Williams",
      role: "Business Owner",
      image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop",
      text: "Professional, punctual, and the results speak for themselves. My car looks showroom-ready! I've used their services 5 times now and the quality is always consistent. Best decision I made!",
      rating: 5,
      service: "Maintenance Detailing",
      date: "1 month ago",
    },
    {
      name: "David Martinez",
      role: "Luxury Car Owner",
      image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop",
      text: "The ceramic coating service is worth every penny. My car has never looked better! The protective layer keeps my luxury vehicle protected from the elements. Outstanding work and customer service.",
      rating: 5,
      service: "Ceramic Coating",
      date: "3 weeks ago",
    },
    {
      name: "Jessica Chen",
      role: "Fleet Manager",
      image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop",
      text: "We use Refined for all our company vehicles. Consistent quality and excellent service every single time. They understand the importance of maintaining our fleet in pristine condition.",
      rating: 5,
      service: "Fleet Detailing",
      date: "2 weeks ago",
    },
    {
      name: "Robert Thompson",
      role: "Car Collector",
      image: "https://images.unsplash.com/photo-1519085360771-9852ef157448?w=100&h=100&fit=crop",
      text: "I entrust my vintage and modern cars to Refined. Their knowledge and care are unmatched. Every vehicle leaves looking better than new. They're my go-to detail service!",
      rating: 5,
      service: "Premium Detail Service",
      date: "3 days ago",
    },
    {
      name: "Amanda Rivera",
      role: "Real Estate Professional",
      image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop",
      text: "I needed my car looking perfect for client meetings. Refined exceeded all expectations. The mobile service is so convenient, and the results were impeccable. Highly recommended!",
      rating: 5,
      service: "Express Detail",
      date: "1 week ago",
    },
  ]

  useEffect(() => {
    if (!autoplay) return
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % testimonials.length)
    }, 5000)
    return () => clearInterval(timer)
  }, [autoplay, testimonials.length])

  return (
    <section id="testimonials" className="py-20 px-4 md:px-8 bg-background">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">What Our Customers Say</h2>
          <p className="text-lg text-foreground/70">Real experiences from our valued clients</p>
        </motion.div>

        <div className="relative" onMouseEnter={() => setAutoplay(false)} onMouseLeave={() => setAutoplay(true)}>
          <AnimatePresence mode="wait">
            <motion.div
              key={current}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5 }}
              className="bg-secondary/50 border-2 border-primary/30 rounded-xl p-8 md:p-12"
            >
              <div className="flex flex-col md:flex-row items-center gap-8">
                {/* Profile Image */}
                <div className="relative w-24 h-24 flex-shrink-0">
                  <Image
                    src={testimonials[current].image || "/placeholder.svg"}
                    alt={testimonials[current].name}
                    fill
                    className="object-cover rounded-full"
                  />
                </div>

                {/* Content */}
                <div className="flex-1 text-center md:text-left">
                  {/* Stars */}
                  <div className="flex justify-center md:justify-start gap-1 mb-4">
                    {Array.from({ length: testimonials[current].rating }).map((_, i) => (
                      <motion.div
                        key={i}
                        initial={{ opacity: 0, scale: 0 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: i * 0.1 }}
                      >
                        <Star className="w-5 h-5 fill-primary text-primary" />
                      </motion.div>
                    ))}
                  </div>

                  {/* Quote */}
                  <p className="text-lg md:text-xl mb-6 text-foreground/90 italic">"{testimonials[current].text}"</p>

                  {/* Service & Date */}
                  <div className="mb-4 text-sm text-foreground/60">
                    <p className="font-medium text-primary">{testimonials[current].service}</p>
                    <p>{testimonials[current].date}</p>
                  </div>

                  {/* Name & Role */}
                  <div>
                    <p className="font-bold text-lg">{testimonials[current].name}</p>
                    <p className="text-primary text-sm">{testimonials[current].role}</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Navigation */}
          <div className="flex justify-center gap-4 mt-8">
            <motion.button
              onClick={() => setCurrent((current - 1 + testimonials.length) % testimonials.length)}
              className="p-3 bg-primary text-primary-foreground rounded-full hover:bg-primary/80"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
            >
              <ChevronLeft className="w-6 h-6" />
            </motion.button>

            <div className="flex gap-2 items-center">
              {testimonials.map((_, i) => (
                <motion.button
                  key={i}
                  onClick={() => setCurrent(i)}
                  className={`w-2 h-2 rounded-full transition-all ${
                    i === current ? "bg-primary w-8" : "bg-primary/30"
                  }`}
                  whileHover={{ scale: 1.2 }}
                />
              ))}
            </div>

            <motion.button
              onClick={() => setCurrent((current + 1) % testimonials.length)}
              className="p-3 bg-primary text-primary-foreground rounded-full hover:bg-primary/80"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
            >
              <ChevronRight className="w-6 h-6" />
            </motion.button>
          </div>
        </div>
      </div>
    </section>
  )
}
