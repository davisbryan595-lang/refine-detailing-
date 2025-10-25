"use client"

import { useState, useEffect } from "react"
import Preloader from "@/components/preloader"
import Hero from "@/components/hero"
import About from "@/components/about"
import Services from "@/components/services"
import Gallery from "@/components/gallery"
import Pricing from "@/components/pricing"
import SpecialOffer from "@/components/special-offer"
import Booking from "@/components/booking"
import Testimonials from "@/components/testimonials"
import Footer from "@/components/footer"
import FloatingContact from "@/components/floating-contact"

export default function Home() {
  const [showPreloader, setShowPreloader] = useState(true)

  useEffect(() => {
    const timer = setTimeout(() => setShowPreloader(false), 3000)
    return () => clearTimeout(timer)
  }, [])

  if (showPreloader) {
    return <Preloader />
  }

  return (
    <main className="bg-background text-foreground overflow-hidden">
      <Hero />
      <About />
      <Services />
      <Gallery />
      <Pricing />
      <Booking />
      <Testimonials />
      <Footer />
      <FloatingContact />
      <SpecialOffer />
    </main>
  )
}
