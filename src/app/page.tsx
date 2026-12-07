import { Navbar } from "@/components/sections/navbar"
import { Hero } from "@/components/sections/hero"
import { Services } from "@/components/sections/services"
import { Process } from "@/components/sections/process"
import { CaseStudies } from "@/components/sections/case-studies"
import { Testimonials } from "@/components/sections/testimonials"
import { About } from "@/components/sections/about"
import { Pricing } from "@/components/sections/pricing"
import { CTA } from "@/components/sections/cta"
import { Contact } from "@/components/sections/contact"
import { Footer } from "@/components/sections/footer"

export default function Home() {
  return (
    <>
      <Navbar />
      <main id="content">
        <Hero />
        <Services />
        <Process />
        <CaseStudies />
        <Testimonials />
        <About />
        <Pricing />
        <CTA />
        <Contact />
      </main>
      <Footer />
    </>
  )
}