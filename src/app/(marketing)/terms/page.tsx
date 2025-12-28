'use client'

import { motion } from 'framer-motion'
import { FileText, AlertCircle, CreditCard, Ban, Scale, RefreshCw } from 'lucide-react'

const sections = [
    {
        icon: FileText,
        title: '1. Acceptance of Terms',
        content: `By accessing and using StudyNest's platform and services, you agree to be bound by these Terms of Service. If you do not agree to these terms, please do not use our services.

These terms apply to all users of our platform, including students, housing providers, and service partners. We reserve the right to update these terms at any time, with changes effective upon posting to this page.`
    },
    {
        icon: AlertCircle,
        title: '2. Service Description',
        content: `StudyNest provides a platform connecting international students in France with:
        
• Housing services and accommodation listings
• Banking account setup assistance through partner institutions
• Administrative support for residence permits, social security, and other official documents
• Educational resources and community support

We act as an intermediary and facilitator. The actual services are provided by our verified partner organizations.`
    },
    {
        icon: CreditCard,
        title: '3. Payments and Refunds',
        content: `Subscription fees and service charges are clearly displayed before purchase. All payments are processed securely through our payment partners.

Premium subscription: Can be cancelled at any time. Refunds are provided on a pro-rata basis for unused periods.

Service fees: Refunds are available if the service cannot be delivered due to factors within our control. Fees for successfully completed services are non-refundable.

Third-party services: Refund policies of our partners apply to their respective services.`
    },
    {
        icon: Ban,
        title: '4. Prohibited Activities',
        content: `Users agree not to:

• Provide false or misleading information in applications
• Use the platform for any unlawful purpose
• Attempt to access other users' accounts or data
• Interfere with the platform's security or functionality
• Harass or abuse other users or our staff
• Misrepresent your identity or eligibility for services
• Resell or redistribute our services without authorization`
    },
    {
        icon: Scale,
        title: '5. Limitation of Liability',
        content: `StudyNest provides services on an "as is" basis. While we strive to ensure accuracy and reliability:

• We do not guarantee the availability of specific housing or services
• Application outcomes with banks and government agencies are determined by those institutions
• We are not responsible for decisions made by third-party service providers
• Our liability is limited to the fees paid for our services

We maintain appropriate insurance and work only with verified partners to minimize risks.`
    },
    {
        icon: RefreshCw,
        title: '6. Modifications and Termination',
        content: `We may modify or discontinue services at any time with reasonable notice. Users may terminate their accounts at any time through their account settings.

We reserve the right to suspend or terminate accounts that violate these terms. Upon termination, we will provide access to download your data for 30 days.

These terms are governed by French law. Any disputes will be resolved in the courts of Paris, France.`
    }
]

export default function TermsPage() {
    return (
        <div className="min-h-screen bg-[#0a0f1a]">
            {/* Hero Section */}
            <section className="relative pt-32 pb-16 overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-b from-blue-500/10 via-transparent to-transparent" />

                <div className="container mx-auto px-4 relative z-10">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                        className="text-center max-w-3xl mx-auto"
                    >
                        <div className="w-16 h-16 rounded-2xl bg-gold-500/10 flex items-center justify-center mx-auto mb-6">
                            <FileText className="w-8 h-8 text-gold-400" />
                        </div>
                        <h1 className="text-4xl md:text-5xl font-display font-bold text-white mb-6">
                            Terms of Service
                        </h1>
                        <p className="text-lg text-white/60 leading-relaxed">
                            Please read these terms carefully before using StudyNest.
                            By using our platform, you agree to these terms.
                        </p>
                        <p className="text-sm text-white/40 mt-4">
                            Last updated: December 28, 2024
                        </p>
                    </motion.div>
                </div>
            </section>

            {/* Content */}
            <section className="py-16">
                <div className="container mx-auto px-4">
                    <div className="max-w-4xl mx-auto space-y-8">
                        {sections.map((section, index) => (
                            <motion.div
                                key={section.title}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.05 }}
                                className="p-8 rounded-2xl bg-white/5 border border-white/10"
                            >
                                <div className="flex items-start gap-4">
                                    <div className="w-12 h-12 rounded-xl bg-gold-500/10 flex items-center justify-center flex-shrink-0">
                                        <section.icon className="w-6 h-6 text-gold-400" />
                                    </div>
                                    <div className="flex-1">
                                        <h2 className="text-xl font-display font-bold text-white mb-4">
                                            {section.title}
                                        </h2>
                                        <div className="text-white/60 leading-relaxed whitespace-pre-line">
                                            {section.content}
                                        </div>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Bottom CTA */}
            <section className="py-16 bg-[#060a12] border-t border-white/5">
                <div className="container mx-auto px-4 text-center">
                    <p className="text-white/60 mb-4">
                        Questions about our terms?
                    </p>
                    <a
                        href="/contact"
                        className="text-gold-400 hover:text-gold-300 font-medium transition-colors"
                    >
                        Contact our Legal Team →
                    </a>
                </div>
            </section>
        </div>
    )
}
