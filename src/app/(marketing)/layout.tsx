import { HeaderPremium, FooterPremium } from '@/components/layout/PremiumLayout'

export default function MarketingLayout({
    children,
}: {
    children: React.ReactNode
}) {
    return (
        <div className="flex min-h-screen flex-col bg-[#0a0f1a]">
            <HeaderPremium />
            <main className="flex-1">{children}</main>
            <FooterPremium />
        </div>
    )
}
