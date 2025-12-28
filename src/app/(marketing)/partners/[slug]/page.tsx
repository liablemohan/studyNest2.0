import { notFound } from 'next/navigation'
import { getPartnerBySlug, MOCK_PARTNERS } from '@/data/mockPartners'
import { PartnerDetailClient } from '@/components/partners/PartnerDetailClient'

// Generate static params for all partners
export function generateStaticParams() {
    return MOCK_PARTNERS.map((partner) => ({
        slug: partner.slug,
    }))
}

interface PartnerPageProps {
    params: Promise<{ slug: string }>
}

export default async function PartnerPage({ params }: PartnerPageProps) {
    const { slug } = await params
    const partner = getPartnerBySlug(slug)

    if (!partner) {
        notFound()
    }

    return <PartnerDetailClient partner={partner} />
}
