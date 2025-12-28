'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'
import { Users, Target, Heart, Globe, Award, Sparkles } from 'lucide-react'

const values = [
    {
        icon: Heart,
        title: 'Student-First',
        description: 'Every decision we make starts with one question: how does this help students succeed?'
    },
    {
        icon: Globe,
        title: 'Global Community',
        description: 'We celebrate diversity and connect students from 100+ countries studying in France.'
    },
    {
        icon: Target,
        title: 'Simplicity',
        description: 'We transform complex French bureaucracy into simple, step-by-step processes.'
    },
    {
        icon: Award,
        title: 'Excellence',
        description: 'We partner only with the best service providers to ensure quality experiences.'
    }
]

const team = [
    { name: 'Marie Laurent', role: 'Founder & CEO', image: '/team/marie.jpg' },
    { name: 'Thomas Dubois', role: 'Head of Operations', image: '/team/thomas.jpg' },
    { name: 'Priya Sharma', role: 'Student Success Lead', image: '/team/priya.jpg' },
    { name: 'Carlos Rodriguez', role: 'Partnerships Director', image: '/team/carlos.jpg' }
]

const stats = [
    { value: '10,000+', label: 'Students Helped' },
    { value: '50+', label: 'Partner Institutions' },
    { value: '100+', label: 'Countries Represented' },
    { value: '98%', label: 'Satisfaction Rate' }
]

export default function AboutPage() {
    return (
        <div className="min-h-screen bg-[#0a0f1a]">
            {/* Hero Section */}
            <section className="relative pt-32 pb-20 overflow-hidden">
                {/* Background gradient */}
                <div className="absolute inset-0 bg-gradient-to-b from-blue-500/10 via-transparent to-transparent" />

                <div className="container mx-auto px-4 relative z-10">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                        className="text-center max-w-3xl mx-auto"
                    >
                        <span className="inline-block px-4 py-1.5 rounded-full bg-gold-500/10 text-gold-400 text-sm font-medium mb-6">
                            Our Story
                        </span>
                        <h1 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold text-white mb-6">
                            From Arrival to{' '}
                            <span className="bg-gradient-to-r from-gold-400 to-gold-200 bg-clip-text text-transparent">
                                Graduation
                            </span>
                        </h1>
                        <p className="text-lg text-white/60 leading-relaxed">
                            We started StudyNest because we experienced the challenges of being international
                            students in France firsthand. Now, we're on a mission to make every student's
                            journey smoother.
                        </p>
                    </motion.div>
                </div>
            </section>

            {/* Stats Section */}
            <section className="py-16 border-y border-white/5">
                <div className="container mx-auto px-4">
                    <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
                        {stats.map((stat, index) => (
                            <motion.div
                                key={stat.label}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1 }}
                                className="text-center"
                            >
                                <div className="text-3xl md:text-4xl font-display font-bold text-gold-400 mb-2">
                                    {stat.value}
                                </div>
                                <div className="text-sm text-white/50">{stat.label}</div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Mission Section */}
            <section className="py-20">
                <div className="container mx-auto px-4">
                    <div className="grid lg:grid-cols-2 gap-16 items-center">
                        <motion.div
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                        >
                            <h2 className="text-3xl md:text-4xl font-display font-bold text-white mb-6">
                                Our Mission
                            </h2>
                            <p className="text-white/60 leading-relaxed mb-6">
                                Moving to France for studies should be exciting, not stressful. We believe every
                                international student deserves access to quality housing, seamless banking, and
                                hassle-free administrative services.
                            </p>
                            <p className="text-white/60 leading-relaxed mb-6">
                                That's why we've built a comprehensive platform that handles all the complexities
                                of settling in France—so you can focus on what matters most: your education and
                                new experiences.
                            </p>
                            <div className="flex items-center gap-4">
                                <div className="w-12 h-12 rounded-full bg-gold-500/10 flex items-center justify-center">
                                    <Sparkles className="w-6 h-6 text-gold-400" />
                                </div>
                                <p className="text-white/80 italic">
                                    "From Arrival to Graduation - We Have Got You Covered!"
                                </p>
                            </div>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, x: 20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            className="relative"
                        >
                            <div className="aspect-square rounded-2xl bg-gradient-to-br from-gold-500/20 to-blue-500/20 p-8 border border-white/10">
                                <div className="w-full h-full rounded-xl bg-[#0a0f1a] flex items-center justify-center">
                                    <Image
                                        src="/logo.png"
                                        alt="StudyNest Logo"
                                        width={300}
                                        height={300}
                                        className="object-contain"
                                    />
                                </div>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* Values Section */}
            <section className="py-20 bg-[#060a12]">
                <div className="container mx-auto px-4">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-center mb-16"
                    >
                        <h2 className="text-3xl md:text-4xl font-display font-bold text-white mb-4">
                            Our Values
                        </h2>
                        <p className="text-white/60 max-w-2xl mx-auto">
                            These principles guide everything we do at StudyNest.
                        </p>
                    </motion.div>

                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                        {values.map((value, index) => (
                            <motion.div
                                key={value.title}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1 }}
                                className="p-6 rounded-2xl bg-white/5 border border-white/10 hover:border-gold-500/30 transition-all group"
                            >
                                <div className="w-12 h-12 rounded-xl bg-gold-500/10 flex items-center justify-center mb-4 group-hover:bg-gold-500/20 transition-colors">
                                    <value.icon className="w-6 h-6 text-gold-400" />
                                </div>
                                <h3 className="text-lg font-semibold text-white mb-2">{value.title}</h3>
                                <p className="text-sm text-white/50">{value.description}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Team Section */}
            <section className="py-20">
                <div className="container mx-auto px-4">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-center mb-16"
                    >
                        <h2 className="text-3xl md:text-4xl font-display font-bold text-white mb-4">
                            Meet Our Team
                        </h2>
                        <p className="text-white/60 max-w-2xl mx-auto">
                            A diverse team of former international students and education experts.
                        </p>
                    </motion.div>

                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                        {team.map((member, index) => (
                            <motion.div
                                key={member.name}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1 }}
                                className="text-center group"
                            >
                                <div className="w-32 h-32 mx-auto mb-4 rounded-full bg-gradient-to-br from-gold-500/20 to-blue-500/20 p-1">
                                    <div className="w-full h-full rounded-full bg-[#0a0f1a] flex items-center justify-center">
                                        <Users className="w-12 h-12 text-white/30" />
                                    </div>
                                </div>
                                <h3 className="text-lg font-semibold text-white">{member.name}</h3>
                                <p className="text-sm text-gold-400">{member.role}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-20 bg-gradient-to-t from-[#060a12] to-[#0a0f1a]">
                <div className="container mx-auto px-4">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-center max-w-2xl mx-auto"
                    >
                        <h2 className="text-3xl md:text-4xl font-display font-bold text-white mb-6">
                            Ready to Start Your Journey?
                        </h2>
                        <p className="text-white/60 mb-8">
                            Join thousands of students who have made France their home with StudyNest.
                        </p>
                        <a
                            href="/signup"
                            className="inline-flex items-center gap-2 px-8 py-4 bg-gold-500 hover:bg-gold-400 text-[#0a0f1a] font-semibold rounded-full transition-all"
                        >
                            Get Started Today
                        </a>
                    </motion.div>
                </div>
            </section>
        </div>
    )
}
