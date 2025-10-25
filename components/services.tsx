"use client"

import { motion } from "framer-motion"
import { Sparkles, Shield, Zap } from "lucide-react"
import Image from "next/image"

export default function Services() {
  const services = [
    {
      title: "Full Detail",
      description: "Complete interior & exterior transformation with premium products",
      icon: Sparkles,
      image: "https://images.unsplash.com/photo-1552820728-8ac41f1ce891?w=500&h=500&fit=crop",
    },
    {
      title: "Ceramic Coating",
      description: "Long-lasting protection with mirror shine and hydrophobic properties",
      icon: Shield,
      image: "https://images.unsplash.com/photo-1487754180144-351b8e29f7ff?w=500&h=500&fit=crop",
    },
    {
      title: "Maintenance Detailing",
      description: "Keep your car flawless year-round with regular maintenance packages",
      icon: Zap,
      image: "https://images.unsplash.com/photo-1489824904134-891ab64532f1?w=500&h=500&fit=crop",
    },
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 },
    },
  }

  return (
    <section className="py-20 px-4 md:px-8 bg-background">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Our Services</h2>
          <p className="text-lg text-foreground/70">Premium detailing solutions tailored to your needs</p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid md:grid-cols-3 gap-8"
        >
          {services.map((service, i) => {
            const Icon = service.icon
            return (
              <motion.div key={i} variants={itemVariants} className="group relative">
                <motion.div
                  className="relative h-80 rounded-xl overflow-hidden mb-6"
                  whileHover={{ scale: 1.05 }}
                  transition={{ duration: 0.3 }}
                >
                  <Image src={service.image || "/placeholder.svg"} alt={service.title} fill className="object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent" />

                  {/* Glow effect on hover */}
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-r from-transparent via-primary/20 to-transparent"
                    animate={{ x: ["-100%", "100%"] }}
                    transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY }}
                    initial={{ x: "-100%" }}
                  />
                </motion.div>

                <div className="relative p-6 bg-secondary/50 rounded-lg border border-primary/20 group-hover:border-primary/50 transition-colors">
                  <Icon className="w-8 h-8 text-primary mb-4" />
                  <h3 className="text-2xl font-bold mb-3">{service.title}</h3>
                  <p className="text-foreground/70 mb-6">{service.description}</p>

                  <motion.button
                    className="px-6 py-2 bg-primary text-primary-foreground rounded-lg font-semibold relative overflow-hidden"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <motion.span
                      className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
                      animate={{ x: ["-100%", "100%"] }}
                      transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY }}
                    />
                    Learn More
                  </motion.button>
                </div>
              </motion.div>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}
