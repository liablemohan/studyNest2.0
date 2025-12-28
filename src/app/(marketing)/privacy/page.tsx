'use client'

import { motion } from 'framer-motion'
import { Shield, Lock, Eye, Database, UserCheck, Globe } from 'lucide-react'

const sections = [
    {
        icon: Database,
        title: '1. Information We Collect',
        content: [
            'Personal information you provide when creating an account (name, email, phone)',
            'Housing preferences and search history',
            'Banking application details submitted through our partners',
            'Communication records when you contact our support team',
            'Usage data including pages visited, features used, and time spent on the platform'
        ]
    },
    {
        icon: Eye,
        title: '2. How We Use Your Information',
        content: [
            'To provide and improve our services (housing, banking, administration)',
            'To match you with suitable housing options and service providers',
            'To process your applications with our banking and administrative partners',
            'To send you important updates about your applications and services',
            'To improve our platform based on usage patterns and feedback'
        ]
    },
    {
        icon: UserCheck,
        title: '3. Information Sharing',
        content: [
            'With housing providers when you express interest in a property',
            'With banking partners when you apply for bank account services',
            'With administrative service providers for document processing',
            'With law enforcement when required by applicable laws',
            'We never sell your personal data to third parties for marketing purposes'
        ]
    },
    {
        icon: Lock,
        title: '4. Data Security',
        content: [
            'All data is encrypted in transit using TLS 1.3 protocol',
            'Sensitive information is encrypted at rest using AES-256',
            'Regular security audits and penetration testing',
            'Access controls and authentication for all team members',
            'GDPR-compliant data processing and storage within the EU'
        ]
    },
    {
        icon: Globe,
        title: '5. Your Rights',
        content: [
            'Access: Request a copy of all personal data we hold about you',
            'Rectification: Correct any inaccurate information in your account',
            'Erasure: Request deletion of your account and associated data',
            'Portability: Receive your data in a machine-readable format',
            'Objection: Opt out of certain data processing activities'
        ]
    },
    {
        icon: Shield,
        title: '6. Contact Us',
        content: [
            'For any privacy-related questions or requests, contact our Data Protection Officer:',
            'Email: privacy@studynest.fr',
            'Address: 123 Rue de la Paix, 75002 Paris, France',
            'We respond to all privacy requests within 30 days as required by GDPR.'
        ]
    }
]

export default function PrivacyPage() {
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
                            <Shield className="w-8 h-8 text-gold-400" />
                        </div>
                        <h1 className="text-4xl md:text-5xl font-display font-bold text-white mb-6">
                            Privacy Policy
                        </h1>
                        <p className="text-lg text-white/60 leading-relaxed">
                            Your privacy is important to us. This policy explains how StudyNest collects,
                            uses, and protects your personal information.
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
                                        <ul className="space-y-3">
                                            {section.content.map((item, i) => (
                                                <li key={i} className="text-white/60 leading-relaxed flex items-start gap-3">
                                                    <span className="w-1.5 h-1.5 rounded-full bg-gold-500 mt-2 flex-shrink-0" />
                                                    {item}
                                                </li>
                                            ))}
                                        </ul>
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
                        Have questions about our privacy practices?
                    </p>
                    <a
                        href="/contact"
                        className="text-gold-400 hover:text-gold-300 font-medium transition-colors"
                    >
                        Contact our Privacy Team →
                    </a>
                </div>
            </section>
        </div>
    )
}
