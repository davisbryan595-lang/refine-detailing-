"use client"

import type React from "react"

import { useState } from "react"
import { motion } from "framer-motion"
import { MapPin, Phone, Mail, Check } from "lucide-react"
import Image from "next/image"

export default function Booking() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    service: "full-detail",
    date: "",
    time: "",
    message: "",
  })
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
    setTimeout(() => setSubmitted(false), 3000)
  }

  return (
    <section id="booking" className="py-20 px-4 md:px-8 bg-secondary/5">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Book Your Detail</h2>
          <p className="text-lg text-foreground/70">Schedule your appointment today</p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12">
          {/* Form */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-sm font-semibold mb-2">Name</label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-4 py-3 bg-background border-2 border-primary/30 rounded-lg focus:border-primary outline-none transition-colors"
                  placeholder="Your name"
                />
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold mb-2">Email</label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full px-4 py-3 bg-background border-2 border-primary/30 rounded-lg focus:border-primary outline-none transition-colors"
                    placeholder="your@email.com"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-2">Phone</label>
                  <input
                    type="tel"
                    required
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full px-4 py-3 bg-background border-2 border-primary/30 rounded-lg focus:border-primary outline-none transition-colors"
                    placeholder="(818) 606-7252"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2">Service</label>
                <select
                  value={formData.service}
                  onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                  className="w-full px-4 py-3 bg-background border-2 border-primary/30 rounded-lg focus:border-primary outline-none transition-colors"
                >
                  <option value="full-detail">Full Detail - $149</option>
                  <option value="essential">Essential Detail - $99</option>
                  <option value="ceramic">Elite Ceramic Package - $249</option>
                </select>
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold mb-2">Date</label>
                  <input
                    type="date"
                    required
                    value={formData.date}
                    onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                    className="w-full px-4 py-3 bg-background border-2 border-primary/30 rounded-lg focus:border-primary outline-none transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-2">Time</label>
                  <input
                    type="time"
                    required
                    value={formData.time}
                    onChange={(e) => setFormData({ ...formData, time: e.target.value })}
                    className="w-full px-4 py-3 bg-background border-2 border-primary/30 rounded-lg focus:border-primary outline-none transition-colors"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2">Message (Optional)</label>
                <textarea
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full px-4 py-3 bg-background border-2 border-primary/30 rounded-lg focus:border-primary outline-none transition-colors resize-none"
                  rows={4}
                  placeholder="Any special requests?"
                />
              </div>

              <motion.button
                type="submit"
                className="w-full py-4 bg-primary text-primary-foreground font-semibold rounded-lg relative overflow-hidden group"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <motion.span
                  className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
                  animate={{ x: ["-100%", "100%"] }}
                  transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY }}
                />
                {submitted ? "Booking Submitted!" : "Book Appointment"}
              </motion.button>

              {submitted && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex items-center justify-center gap-2 text-primary"
                >
                  <Check className="w-5 h-5" />
                  <span>Thank you! We'll contact you soon.</span>
                </motion.div>
              )}
            </form>
          </motion.div>

          {/* Contact Info & Map */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            {/* Map */}
            <div className="relative h-64 rounded-lg overflow-hidden border-2 border-primary/30">
              <Image
                src="https://images.unsplash.com/photo-1524661135-423995f22d0b?w=600&h=400&fit=crop"
                alt="Van Nuys, CA location"
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/60 to-transparent" />
            </div>

            {/* Contact Info */}
            <div className="space-y-6">
              <motion.div className="flex items-start gap-4" whileHover={{ x: 10 }}>
                <MapPin className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-semibold mb-1">Location</h3>
                  <p className="text-foreground/70">Van Nuys, CA 91401</p>
                  <p className="text-foreground/70">Serving 20-mile radius</p>
                </div>
              </motion.div>

              <motion.div className="flex items-start gap-4" whileHover={{ x: 10 }}>
                <Phone className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-semibold mb-1">Phone</h3>
                  <a href="tel:+18186067252" className="text-primary hover:text-primary/80">
                    (818) 606-7252
                  </a>
                </div>
              </motion.div>

              <motion.div className="flex items-start gap-4" whileHover={{ x: 10 }}>
                <Mail className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-semibold mb-1">Email</h3>
                  <a href="mailto:info@refineddetailing.com" className="text-primary hover:text-primary/80">
                    info@refineddetailing.com
                  </a>
                </div>
              </motion.div>
            </div>

            {/* Quick Action Buttons */}
            <div className="space-y-3 pt-6 border-t border-primary/20">
              <p className="text-sm font-semibold text-foreground/70">Quick Contact</p>
              <div className="flex gap-3">
                <motion.a
                  href="https://wa.me/18186067252"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 py-3 bg-green-600 text-white rounded-lg font-semibold text-center hover:bg-green-700"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  WhatsApp
                </motion.a>
                <motion.a
                  href="tel:+18186067252"
                  className="flex-1 py-3 bg-primary text-primary-foreground rounded-lg font-semibold text-center hover:bg-primary/90"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  Call
                </motion.a>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
