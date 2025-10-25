"use client"

import { motion } from "framer-motion"
import { Facebook, Phone, Mail, MapPin } from "lucide-react"
import Image from "next/image"

export default function Footer() {
  const currentYear = new Date().getFullYear()

  const footerLinks = [
    {
      title: "Quick Links",
      links: ["Home", "Services", "Gallery", "Pricing", "Contact"],
    },
    {
      title: "Services",
      links: ["Full Detail", "Ceramic Coating", "Maintenance Detailing"],
    },
    {
      title: "Contact",
      links: ["(818) 606-7252", "Van Nuys, CA", "info@refineddetailing.com"],
    },
  ]

  return (
    <footer className="bg-gradient-to-b from-secondary/20 to-background border-t border-primary/20">
      <div className="max-w-6xl mx-auto px-4 md:px-8 py-16">
        {/* Main Footer Content */}
        <div className="grid md:grid-cols-4 gap-12 mb-12">
          {/* Logo & Description */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <div className="relative w-20 h-20 mb-4">
              <Image
                src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/refined-tnCmTXAM37qNpxOa3DaBvqJzgOyU7Q.jpg"
                alt="Refined Mobile Detailing"
                fill
                className="object-contain"
              />
            </div>
            <p className="text-foreground/70 text-sm">
              Premium mobile detailing service dedicated to perfection, convenience, and quality.
            </p>
          </motion.div>

          {/* Footer Links */}
          {footerLinks.map((section, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: (i + 1) * 0.1 }}
              viewport={{ once: true }}
            >
              <h3 className="font-bold mb-4">{section.title}</h3>
              <ul className="space-y-2">
                {section.links.map((link, j) => (
                  <li key={j}>
                    <a href="#" className="text-foreground/70 hover:text-primary transition-colors text-sm">
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        {/* Social Icons */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="flex justify-center gap-6 py-8 border-t border-primary/20"
        >
          <motion.a
            href="https://www.facebook.com/profile.php?id=61557708962177"
            target="_blank"
            rel="noopener noreferrer"
            className="p-3 bg-primary/10 rounded-full hover:bg-primary/20 transition-colors"
            whileHover={{ scale: 1.2, rotate: 360 }}
            transition={{ duration: 0.5 }}
          >
            <Facebook className="w-6 h-6 text-primary" />
          </motion.a>

          <motion.a
            href="tel:+18186067252"
            className="p-3 bg-primary/10 rounded-full hover:bg-primary/20 transition-colors"
            whileHover={{ scale: 1.2, rotate: 360 }}
            transition={{ duration: 0.5 }}
          >
            <Phone className="w-6 h-6 text-primary" />
          </motion.a>

          <motion.a
            href="mailto:info@refineddetailing.com"
            className="p-3 bg-primary/10 rounded-full hover:bg-primary/20 transition-colors"
            whileHover={{ scale: 1.2, rotate: 360 }}
            transition={{ duration: 0.5 }}
          >
            <Mail className="w-6 h-6 text-primary" />
          </motion.a>

          <motion.a
            href="#"
            className="p-3 bg-primary/10 rounded-full hover:bg-primary/20 transition-colors"
            whileHover={{ scale: 1.2, rotate: 360 }}
            transition={{ duration: 0.5 }}
          >
            <MapPin className="w-6 h-6 text-primary" />
          </motion.a>
        </motion.div>

        {/* Copyright */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center pt-8 border-t border-primary/20"
        >
          <p className="text-foreground/60 text-sm">
            © {currentYear} Refined Mobile Detailing | Website by The Linkage Digital
          </p>
        </motion.div>
      </div>
    </footer>
  )
}
