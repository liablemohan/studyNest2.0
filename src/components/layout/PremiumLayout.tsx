'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { ThemeToggle } from '@/components/ui/ThemeToggle'
import { useAuth } from '@/context/AuthContext'
import { mainNav } from '@/config/navigation'

export function HeaderPremium() {
    const [isScrolled, setIsScrolled] = useState(false)
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
    const { user, logout } = useAuth()

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50)
        }
        window.addEventListener('scroll', handleScroll)
        return () => window.removeEventListener('scroll', handleScroll)
    }, [])

    return (
        <>
            <motion.header
                initial={{ y: -100 }}
                animate={{ y: 0 }}
                transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${isScrolled
                    ? 'bg-[#0a0f1a]/80 backdrop-blur-xl border-b border-white/5'
                    : 'bg-transparent'
                    }`}
            >
                <div className="container mx-auto px-4">
                    <div className="flex items-center justify-between h-20">
                        {/* Logo */}
                        <Link href="/" className="flex items-center gap-3">
                            <img
                                src="/logo.png"
                                alt="StudyNest"
                                className="h-12 w-auto"
                            />
                            <motion.span
                                whileHover={{ scale: 1.05 }}
                                className="text-2xl font-display font-bold text-white hidden sm:block"
                            >
                                Study<span className="text-gold-400">Nest</span>
                            </motion.span>
                        </Link>

                        {/* Desktop Navigation */}
                        <nav className="hidden lg:flex items-center gap-1">
                            {mainNav.map((item) => (
                                <Link key={item.href} href={item.href}>
                                    <motion.span
                                        whileHover={{ color: '#D4AF37' }}
                                        className="px-4 py-2 text-sm text-white/70 hover:text-gold-400 transition-colors cursor-pointer"
                                    >
                                        {item.title}
                                    </motion.span>
                                </Link>
                            ))}
                        </nav>

                        {/* Theme Toggle & CTA Buttons */}
                        <div className="hidden lg:flex items-center gap-3">
                            <ThemeToggle variant="icon" />
                            {user ? (
                                <>
                                    <Link href="/dashboard">
                                        <Button
                                            variant="ghost"
                                            className="text-white/70 hover:text-white hover:bg-white/5"
                                        >
                                            Dashboard
                                        </Button>
                                    </Link>
                                    <Button
                                        variant="ghost"
                                        onClick={logout}
                                        className="text-white/70 hover:text-white hover:bg-white/5"
                                    >
                                        Logout
                                    </Button>
                                </>
                            ) : (
                                <>
                                    <Link href="/login">
                                        <Button
                                            variant="ghost"
                                            className="text-white/70 hover:text-white hover:bg-white/5"
                                        >
                                            Sign In
                                        </Button>
                                    </Link>
                                    <Link href="/signup">
                                        <Button
                                            className="bg-gold-500 hover:bg-gold-400 text-brand-900 rounded-full px-6"
                                        >
                                            Get Started
                                        </Button>
                                    </Link>
                                </>
                            )}
                        </div>

                        {/* Mobile Menu Button */}
                        <button
                            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                            className="lg:hidden p-2 text-white/70 hover:text-white"
                        >
                            {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
                        </button>
                    </div>
                </div>
            </motion.header>

            {/* Mobile Menu */}
            <AnimatePresence>
                {isMobileMenuOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        className="fixed inset-0 z-40 bg-[#0a0f1a] pt-24 lg:hidden"
                    >
                        <div className="container mx-auto px-4">
                            <nav className="flex flex-col gap-2">
                                {mainNav.map((item, index) => (
                                    <motion.div
                                        key={item.href}
                                        initial={{ opacity: 0, x: -20 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        transition={{ delay: index * 0.05 }}
                                    >
                                        <Link
                                            href={item.href}
                                            onClick={() => setIsMobileMenuOpen(false)}
                                            className="block py-3 text-xl text-white/70 hover:text-white border-b border-white/10"
                                        >
                                            {item.title}
                                        </Link>
                                    </motion.div>
                                ))}
                            </nav>

                            <div className="mt-8 flex flex-col gap-3">
                                {user ? (
                                    <>
                                        <Link href="/dashboard" onClick={() => setIsMobileMenuOpen(false)}>
                                            <Button className="w-full" variant="outline">
                                                Dashboard
                                            </Button>
                                        </Link>
                                        <Button onClick={() => { logout(); setIsMobileMenuOpen(false); }} variant="ghost">
                                            Logout
                                        </Button>
                                    </>
                                ) : (
                                    <>
                                        <Link href="/login" onClick={() => setIsMobileMenuOpen(false)}>
                                            <Button className="w-full" variant="outline">
                                                Sign In
                                            </Button>
                                        </Link>
                                        <Link href="/signup" onClick={() => setIsMobileMenuOpen(false)}>
                                            <Button className="w-full bg-gold-500 hover:bg-gold-400 text-brand-900">
                                                Get Started
                                            </Button>
                                        </Link>
                                    </>
                                )}
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    )
}

export function FooterPremium() {
    const footerLinks = {
        product: [
            { label: 'Housing', href: '/housing' },
            { label: 'Banking', href: '/banking' },
            { label: 'Services', href: '/services' },
            { label: 'Pricing', href: '/pricing' },
        ],
        company: [
            { label: 'About', href: '/about' },
            { label: 'Partners', href: '/partners' },
            { label: 'FAQ', href: '/faq' },
            { label: 'Contact', href: '/contact' },
        ],
        legal: [
            { label: 'Privacy', href: '/privacy' },
            { label: 'Terms', href: '/terms' },
            { label: 'Cookies', href: '/cookies' },
        ],
    }

    return (
        <footer className="bg-[#060a12] border-t border-white/5">
            <div className="container mx-auto px-4 py-16">
                <div className="grid md:grid-cols-4 gap-12">
                    {/* Brand */}
                    <div className="md:col-span-1">
                        <Link href="/" className="flex items-center gap-3 mb-6">
                            <img
                                src="/logo.png"
                                alt="StudyNest"
                                className="h-10 w-auto"
                            />
                            <span className="text-2xl font-display font-bold text-white">
                                Study<span className="text-gold-400">Nest</span>
                            </span>
                        </Link>
                        <p className="text-sm text-white/40 leading-relaxed mb-6">
                            Your gateway to a stress-free student life in France. Housing, banking, and admin—all simplified.
                        </p>
                        <div className="flex gap-4">
                            {['Twitter', 'LinkedIn', 'Instagram'].map((social) => (
                                <a
                                    key={social}
                                    href="#"
                                    className="w-10 h-10 rounded-full bg-white/5 border border-white/10 
                           flex items-center justify-center text-white/50 hover:text-white 
                           hover:border-white/30 transition-all"
                                >
                                    <span className="text-xs">{social.charAt(0)}</span>
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Links */}
                    {Object.entries(footerLinks).map(([category, links]) => (
                        <div key={category}>
                            <h4 className="text-xs uppercase tracking-[0.2em] text-white/50 mb-6">
                                {category}
                            </h4>
                            <ul className="space-y-3">
                                {links.map((link) => (
                                    <li key={link.href}>
                                        <Link
                                            href={link.href}
                                            className="text-sm text-white/40 hover:text-white transition-colors"
                                        >
                                            {link.label}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>

                {/* Bottom */}
                <div className="mt-16 pt-8 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-4">
                    <p className="text-xs text-white/30">
                        © {new Date().getFullYear()} StudyNest. All rights reserved.
                    </p>
                    <p className="text-xs text-white/30">
                        Made with ❤️ for international students
                    </p>
                </div>
            </div>
        </footer>
    )
}
