import { Header } from '@/components/layout/Header'
import { Footer } from '@/components/layout/Footer'
import {
  Hero,
  Stats,
  Features,
  HowItWorks,
  Testimonials,
  PricingPreview,
  FAQ,
  CTA
} from '@/components/landing'

export default function HomePage() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Stats />
        <Features />
        <HowItWorks />
        <Testimonials />
        <PricingPreview />
        <FAQ />
        <CTA />
      </main>
      <Footer />
    </>
  )
}
