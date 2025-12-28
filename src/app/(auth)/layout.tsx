import Link from 'next/link'
import { siteConfig } from '@/config/site'

export default function AuthLayout({
    children,
}: {
    children: React.ReactNode
}) {
    return (
        <div className="min-h-screen flex">
            {/* Left side - Branding */}
            <div className="hidden lg:flex lg:w-1/2 bg-brand-500 text-white p-12 flex-col justify-between">
                <Link href="/" className="flex items-center space-x-2">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-white text-brand-500 font-bold text-xl">
                        S
                    </div>
                    <span className="text-2xl font-display font-bold">
                        {siteConfig.name}
                    </span>
                </Link>

                <div className="max-w-md">
                    <h1 className="text-4xl font-display font-bold mb-6">
                        Your journey to France starts here
                    </h1>
                    <p className="text-lg text-beige-200 mb-8">
                        Join 2,000+ international students who simplified their transition with StudyNest.
                    </p>
                    <div className="space-y-4">
                        <div className="flex items-center gap-3">
                            <div className="w-8 h-8 rounded-full bg-gold-500 flex items-center justify-center text-brand-900 font-bold text-sm">
                                ✓
                            </div>
                            <span className="text-beige-100">Verified housing in major cities</span>
                        </div>
                        <div className="flex items-center gap-3">
                            <div className="w-8 h-8 rounded-full bg-gold-500 flex items-center justify-center text-brand-900 font-bold text-sm">
                                ✓
                            </div>
                            <span className="text-beige-100">Fast-track bank account opening</span>
                        </div>
                        <div className="flex items-center gap-3">
                            <div className="w-8 h-8 rounded-full bg-gold-500 flex items-center justify-center text-brand-900 font-bold text-sm">
                                ✓
                            </div>
                            <span className="text-beige-100">24/7 dedicated support</span>
                        </div>
                    </div>
                </div>

                <p className="text-sm text-beige-300">
                    © {new Date().getFullYear()} {siteConfig.company.name}
                </p>
            </div>

            {/* Right side - Auth form */}
            <div className="flex-1 flex items-center justify-center p-6 bg-white">
                <div className="w-full max-w-md">
                    {/* Mobile logo */}
                    <div className="lg:hidden mb-8">
                        <Link href="/" className="flex items-center justify-center space-x-2">
                            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-brand-500 text-white font-bold text-xl">
                                S
                            </div>
                            <span className="text-2xl font-display font-bold text-brand-500">
                                {siteConfig.name}
                            </span>
                        </Link>
                    </div>
                    {children}
                </div>
            </div>
        </div>
    )
}
