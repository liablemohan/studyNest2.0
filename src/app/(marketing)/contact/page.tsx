'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Mail, Phone, MapPin, Clock, Send, MessageSquare } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'

const contactInfo = [
    {
        icon: Mail,
        title: 'Email Us',
        value: 'hello@studynest.fr',
        description: 'We respond within 24 hours'
    },
    {
        icon: Phone,
        title: 'Call Us',
        value: '+33 1 23 45 67 89',
        description: 'Mon-Fri, 9am-6pm CET'
    },
    {
        icon: MapPin,
        title: 'Visit Us',
        value: 'Paris, France',
        description: '123 Rue de la Paix, 75002'
    },
    {
        icon: Clock,
        title: 'Office Hours',
        value: '9:00 - 18:00 CET',
        description: 'Monday to Friday'
    }
]

const faqs = [
    {
        question: 'How quickly can I get help?',
        answer: 'Most inquiries are answered within 24 hours during business days.'
    },
    {
        question: 'Do you offer phone support?',
        answer: 'Yes! Our phone lines are open Monday to Friday, 9am-6pm CET.'
    },
    {
        question: 'Can I schedule a video call?',
        answer: 'Absolutely! Premium members can book 1-on-1 video consultations.'
    }
]

export default function ContactPage() {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        subject: '',
        message: ''
    })
    const [isSubmitting, setIsSubmitting] = useState(false)
    const [submitted, setSubmitted] = useState(false)

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        setIsSubmitting(true)
        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 1500))
        setIsSubmitting(false)
        setSubmitted(true)
    }

    return (
        <div className="min-h-screen bg-[#0a0f1a]">
            {/* Hero Section */}
            <section className="relative pt-32 pb-20 overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-b from-blue-500/10 via-transparent to-transparent" />

                <div className="container mx-auto px-4 relative z-10">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                        className="text-center max-w-3xl mx-auto"
                    >
                        <span className="inline-block px-4 py-1.5 rounded-full bg-gold-500/10 text-gold-400 text-sm font-medium mb-6">
                            Get in Touch
                        </span>
                        <h1 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold text-white mb-6">
                            We're Here to{' '}
                            <span className="bg-gradient-to-r from-gold-400 to-gold-200 bg-clip-text text-transparent">
                                Help
                            </span>
                        </h1>
                        <p className="text-lg text-white/60 leading-relaxed">
                            Have questions about our services? Need assistance with your application?
                            Our friendly team is ready to help you every step of the way.
                        </p>
                    </motion.div>
                </div>
            </section>

            {/* Contact Info Cards */}
            <section className="py-16 border-y border-white/5">
                <div className="container mx-auto px-4">
                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                        {contactInfo.map((info, index) => (
                            <motion.div
                                key={info.title}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1 }}
                                className="p-6 rounded-2xl bg-white/5 border border-white/10 hover:border-gold-500/30 transition-all group text-center"
                            >
                                <div className="w-12 h-12 rounded-xl bg-gold-500/10 flex items-center justify-center mx-auto mb-4 group-hover:bg-gold-500/20 transition-colors">
                                    <info.icon className="w-6 h-6 text-gold-400" />
                                </div>
                                <h3 className="text-sm text-white/50 mb-1">{info.title}</h3>
                                <p className="text-lg font-semibold text-white mb-1">{info.value}</p>
                                <p className="text-xs text-white/40">{info.description}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Contact Form & FAQ */}
            <section className="py-20">
                <div className="container mx-auto px-4">
                    <div className="grid lg:grid-cols-2 gap-16">
                        {/* Contact Form */}
                        <motion.div
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                        >
                            <h2 className="text-2xl md:text-3xl font-display font-bold text-white mb-6">
                                Send Us a Message
                            </h2>

                            {submitted ? (
                                <motion.div
                                    initial={{ opacity: 0, scale: 0.95 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    className="p-8 rounded-2xl bg-green-500/10 border border-green-500/30 text-center"
                                >
                                    <div className="w-16 h-16 rounded-full bg-green-500/20 flex items-center justify-center mx-auto mb-4">
                                        <MessageSquare className="w-8 h-8 text-green-400" />
                                    </div>
                                    <h3 className="text-xl font-semibold text-white mb-2">Message Sent!</h3>
                                    <p className="text-white/60">
                                        Thank you for reaching out. We'll get back to you within 24 hours.
                                    </p>
                                </motion.div>
                            ) : (
                                <form onSubmit={handleSubmit} className="space-y-6">
                                    <div className="grid md:grid-cols-2 gap-4">
                                        <div>
                                            <label className="block text-sm text-white/60 mb-2">Your Name</label>
                                            <Input
                                                value={formData.name}
                                                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                                placeholder="John Doe"
                                                required
                                                className="bg-white/5 border-white/10 text-white placeholder:text-white/30 focus:border-gold-500"
                                            />
                                        </div>
                                        <div>
                                            <label className="block text-sm text-white/60 mb-2">Email Address</label>
                                            <Input
                                                type="email"
                                                value={formData.email}
                                                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                                placeholder="john@example.com"
                                                required
                                                className="bg-white/5 border-white/10 text-white placeholder:text-white/30 focus:border-gold-500"
                                            />
                                        </div>
                                    </div>
                                    <div>
                                        <label className="block text-sm text-white/60 mb-2">Subject</label>
                                        <Input
                                            value={formData.subject}
                                            onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                                            placeholder="How can we help?"
                                            required
                                            className="bg-white/5 border-white/10 text-white placeholder:text-white/30 focus:border-gold-500"
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-sm text-white/60 mb-2">Message</label>
                                        <Textarea
                                            value={formData.message}
                                            onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                                            placeholder="Tell us more about your inquiry..."
                                            required
                                            rows={5}
                                            className="bg-white/5 border-white/10 text-white placeholder:text-white/30 focus:border-gold-500 resize-none"
                                        />
                                    </div>
                                    <Button
                                        type="submit"
                                        disabled={isSubmitting}
                                        className="w-full bg-gold-500 hover:bg-gold-400 text-[#0a0f1a] font-semibold rounded-full py-6"
                                    >
                                        {isSubmitting ? (
                                            'Sending...'
                                        ) : (
                                            <>
                                                <Send className="w-4 h-4 mr-2" />
                                                Send Message
                                            </>
                                        )}
                                    </Button>
                                </form>
                            )}
                        </motion.div>

                        {/* FAQ Section */}
                        <motion.div
                            initial={{ opacity: 0, x: 20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                        >
                            <h2 className="text-2xl md:text-3xl font-display font-bold text-white mb-6">
                                Quick Answers
                            </h2>
                            <div className="space-y-4">
                                {faqs.map((faq, index) => (
                                    <div
                                        key={index}
                                        className="p-6 rounded-2xl bg-white/5 border border-white/10"
                                    >
                                        <h3 className="text-lg font-semibold text-white mb-2">{faq.question}</h3>
                                        <p className="text-white/60">{faq.answer}</p>
                                    </div>
                                ))}
                            </div>

                            {/* Map Placeholder */}
                            <div className="mt-8 aspect-video rounded-2xl bg-gradient-to-br from-gold-500/10 to-blue-500/10 border border-white/10 flex items-center justify-center">
                                <div className="text-center">
                                    <MapPin className="w-12 h-12 text-gold-400 mx-auto mb-3" />
                                    <p className="text-white/60">Paris, France</p>
                                    <p className="text-sm text-white/40">123 Rue de la Paix, 75002</p>
                                </div>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </section>
        </div>
    )
}
