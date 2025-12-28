'use client'

import { motion } from 'framer-motion'
import { Cookie, Settings, BarChart3, Shield, ToggleLeft, HelpCircle } from 'lucide-react'

const cookieTypes = [
    {
        icon: Shield,
        name: 'Essential Cookies',
        required: true,
        description: 'Required for the website to function properly. These cannot be disabled.',
        examples: ['Session management', 'Security tokens', 'Login status', 'Language preferences']
    },
    {
        icon: BarChart3,
        name: 'Analytics Cookies',
        required: false,
        description: 'Help us understand how visitors interact with our website to improve user experience.',
        examples: ['Page views', 'Time on site', 'Navigation paths', 'Error tracking']
    },
    {
        icon: Settings,
        name: 'Functional Cookies',
        required: false,
        description: 'Enable enhanced features and personalization based on your preferences.',
        examples: ['Saved search filters', 'Recently viewed listings', 'Dashboard layout', 'Theme preferences']
    },
    {
        icon: ToggleLeft,
        name: 'Marketing Cookies',
        required: false,
        description: 'Used to deliver relevant advertisements and track campaign effectiveness.',
        examples: ['Ad targeting', 'Campaign attribution', 'Retargeting', 'Social media integration']
    }
]

const faqs = [
    {
        question: 'What are cookies?',
        answer: 'Cookies are small text files stored on your device when you visit websites. They help remember your preferences and improve your browsing experience.'
    },
    {
        question: 'How can I manage cookies?',
        answer: 'You can manage cookie preferences through your browser settings or by clicking "Cookie Settings" in our footer. Note that disabling some cookies may affect site functionality.'
    },
    {
        question: 'How long do cookies last?',
        answer: 'Essential cookies last for your session. Other cookies may persist for up to 12 months, after which they are automatically deleted or require re-consent.'
    },
    {
        question: 'Do you share cookie data?',
        answer: 'Analytics data may be shared with our analytics providers (Google Analytics). Marketing cookies may share data with advertising partners. Essential cookies are never shared.'
    }
]

export default function CookiesPage() {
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
                            <Cookie className="w-8 h-8 text-gold-400" />
                        </div>
                        <h1 className="text-4xl md:text-5xl font-display font-bold text-white mb-6">
                            Cookie Policy
                        </h1>
                        <p className="text-lg text-white/60 leading-relaxed">
                            This policy explains how StudyNest uses cookies and similar technologies
                            to recognize you when you visit our platform.
                        </p>
                        <p className="text-sm text-white/40 mt-4">
                            Last updated: December 28, 2024
                        </p>
                    </motion.div>
                </div>
            </section>

            {/* Cookie Types */}
            <section className="py-16 border-y border-white/5">
                <div className="container mx-auto px-4">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-2xl md:text-3xl font-display font-bold text-white text-center mb-12"
                    >
                        Types of Cookies We Use
                    </motion.h2>

                    <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-6">
                        {cookieTypes.map((cookie, index) => (
                            <motion.div
                                key={cookie.name}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1 }}
                                className="p-6 rounded-2xl bg-white/5 border border-white/10"
                            >
                                <div className="flex items-start gap-4 mb-4">
                                    <div className="w-10 h-10 rounded-xl bg-gold-500/10 flex items-center justify-center flex-shrink-0">
                                        <cookie.icon className="w-5 h-5 text-gold-400" />
                                    </div>
                                    <div className="flex-1">
                                        <div className="flex items-center gap-2 mb-1">
                                            <h3 className="text-lg font-semibold text-white">{cookie.name}</h3>
                                            {cookie.required && (
                                                <span className="px-2 py-0.5 text-xs rounded-full bg-gold-500/20 text-gold-400">
                                                    Required
                                                </span>
                                            )}
                                        </div>
                                        <p className="text-sm text-white/60">{cookie.description}</p>
                                    </div>
                                </div>
                                <div className="pl-14">
                                    <p className="text-xs text-white/40 mb-2">Examples:</p>
                                    <div className="flex flex-wrap gap-2">
                                        {cookie.examples.map((example) => (
                                            <span
                                                key={example}
                                                className="px-2 py-1 text-xs rounded bg-white/5 text-white/50"
                                            >
                                                {example}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* FAQ Section */}
            <section className="py-16">
                <div className="container mx-auto px-4">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-center mb-12"
                    >
                        <HelpCircle className="w-8 h-8 text-gold-400 mx-auto mb-4" />
                        <h2 className="text-2xl md:text-3xl font-display font-bold text-white">
                            Frequently Asked Questions
                        </h2>
                    </motion.div>

                    <div className="max-w-3xl mx-auto space-y-4">
                        {faqs.map((faq, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.05 }}
                                className="p-6 rounded-2xl bg-white/5 border border-white/10"
                            >
                                <h3 className="text-lg font-semibold text-white mb-2">{faq.question}</h3>
                                <p className="text-white/60">{faq.answer}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Bottom CTA */}
            <section className="py-16 bg-[#060a12] border-t border-white/5">
                <div className="container mx-auto px-4 text-center">
                    <p className="text-white/60 mb-4">
                        Want to change your cookie preferences?
                    </p>
                    <button className="text-gold-400 hover:text-gold-300 font-medium transition-colors">
                        Manage Cookie Settings →
                    </button>
                </div>
            </section>
        </div>
    )
}
