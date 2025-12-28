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
            <Hero />
            <Stats />
            <Features />
            <HowItWorks />
            <Testimonials />
            <PricingPreview />
            <FAQ />
            <CTA />
        </>
    )
}
