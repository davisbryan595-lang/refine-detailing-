"use client"

import { motion } from "framer-motion"
import { MessageCircle, Phone, Mail } from "lucide-react"
import { useState } from "react"
import { AnimatePresence } from "framer-motion"

export default function FloatingContact() {
  const [isOpen, setIsOpen] = useState(false)

  const contacts = [
    {
      icon: MessageCircle,
      label: "WhatsApp",
      href: "https://wa.me/18186067252",
      color: "bg-green-600",
    },
    {
      icon: Phone,
      label: "Call",
      href: "tel:+18186067252",
      color: "bg-primary",
    },
    {
      icon: Mail,
      label: "Email",
      href: "mailto:info@refineddetailing.com",
      color: "bg-blue-600",
    },
  ]

  return (
    <motion.div className="fixed bottom-8 right-8 z-40">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            className="absolute bottom-20 right-0 flex flex-col gap-3"
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0 }}
          >
            {contacts.map((contact, i) => {
              const Icon = contact.icon
              return (
                <motion.a
                  key={i}
                  href={contact.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`${contact.color} text-white p-4 rounded-full shadow-lg hover:shadow-xl transition-shadow flex items-center gap-3 whitespace-nowrap`}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  transition={{ delay: i * 0.1 }}
                  whileHover={{ scale: 1.1 }}
                >
                  <Icon className="w-5 h-5" />
                  <span className="text-sm font-semibold">{contact.label}</span>
                </motion.a>
              )
            })}
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        onClick={() => setIsOpen(!isOpen)}
        className="bg-primary text-primary-foreground p-4 rounded-full shadow-lg hover:shadow-xl transition-shadow"
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        animate={{ rotate: isOpen ? 45 : 0 }}
      >
        <MessageCircle className="w-6 h-6" />
      </motion.button>
    </motion.div>
  )
}
