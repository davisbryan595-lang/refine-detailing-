"use client"

import { motion } from "framer-motion"
import { Check } from "lucide-react"

export default function Pricing() {
  const packages = [
    {
      name: "Essential Detail",
      price: 99,
      description: "Perfect for regular maintenance",
      features: ["Exterior wash & dry", "Tire shine", "Interior vacuum", "Dashboard wipe"],
      popular: false,
    },
    {
      name: "Refined Full Detail",
      price: 149,
      description: "Our most popular package",
      features: [
        "Complete exterior detail",
        "Interior deep clean",
        "Leather conditioning",
        "Window treatment",
        "Tire & wheel detail",
      ],
      popular: true,
    },
    {
      name: "Elite Ceramic Package",
      price: 249,
      description: "Premium protection & shine",
      features: [
        "Full detail service",
        "Ceramic coating application",
        "Paint protection film",
        "Interior protection",
        "2-year warranty",
      ],
      popular: false,
    },
  ]

  return (
    <section id="pricing" className="py-20 px-4 md:px-8 bg-background">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Pricing</h2>
          <p className="text-lg text-foreground/70">Transparent pricing for premium services</p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {packages.map((pkg, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              viewport={{ once: true }}
              className={`relative rounded-xl p-8 border-2 transition-all ${
                pkg.popular
                  ? "border-primary bg-primary/5 scale-105"
                  : "border-primary/20 bg-secondary/30 hover:border-primary/50"
              }`}
            >
              {pkg.popular && (
                <motion.div
                  className="absolute -top-4 left-1/2 transform -translate-x-1/2 bg-primary text-primary-foreground px-4 py-1 rounded-full text-sm font-semibold"
                  animate={{ y: [0, -5, 0] }}
                  transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY }}
                >
                  Most Popular
                </motion.div>
              )}

              <h3 className="text-2xl font-bold mb-2">{pkg.name}</h3>
              <p className="text-foreground/60 mb-6">{pkg.description}</p>

              <motion.div
                className="mb-8"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ duration: 0.6, delay: 0.2 }}
              >
                <span className="text-5xl font-bold text-primary">${pkg.price}</span>
                <span className="text-foreground/60 ml-2">from</span>
              </motion.div>

              <ul className="space-y-4 mb-8">
                {pkg.features.map((feature, j) => (
                  <motion.li
                    key={j}
                    className="flex items-center gap-3"
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.4, delay: j * 0.05 }}
                  >
                    <Check className="w-5 h-5 text-primary flex-shrink-0" />
                    <span className="text-foreground/80">{feature}</span>
                  </motion.li>
                ))}
              </ul>

              <motion.button
                className={`w-full py-3 rounded-lg font-semibold relative overflow-hidden group ${
                  pkg.popular
                    ? "bg-primary text-primary-foreground"
                    : "border-2 border-primary text-primary hover:bg-primary/10"
                }`}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <motion.span
                  className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
                  animate={{ x: ["-100%", "100%"] }}
                  transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY }}
                />
                Book Now
              </motion.button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
