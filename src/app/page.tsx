import { HeroWith3D } from '@/components/landing/HeroWith3D'
import { ServicesPremium } from '@/components/landing/ServicesPremium'
import { TestimonialsPremium } from '@/components/landing/TestimonialsPremium'
import { ProcessPremium, CTAPremium } from '@/components/landing/ProcessPremium'
import { HeaderPremium, FooterPremium } from '@/components/layout/PremiumLayout'

export default function Home() {
  return (
    <main className="bg-[#0a0f1a]">
      <HeaderPremium />
      <HeroWith3D />
      <ServicesPremium />
      <ProcessPremium />
      <TestimonialsPremium />
      <CTAPremium />
      <FooterPremium />
    </main>
  )
}
