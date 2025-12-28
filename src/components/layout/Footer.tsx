import Link from 'next/link'
import { Facebook, Twitter, Instagram, Linkedin, Mail, Phone, MapPin } from 'lucide-react'
import { siteConfig } from '@/config/site'
import { footerNav } from '@/config/navigation'

export function Footer() {
    const currentYear = new Date().getFullYear()

    return (
        <footer className="bg-brand-500 text-white">
            {/* Main Footer */}
            <div className="container mx-auto px-4 py-12">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {/* Brand Column */}
                    <div className="space-y-4">
                        <Link href="/" className="flex items-center space-x-2">
                            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-white text-brand-500 font-bold">
                                S
                            </div>
                            <span className="text-xl font-display font-bold">
                                {siteConfig.name}
                            </span>
                        </Link>
                        <p className="text-beige-300 text-sm">
                            {siteConfig.description}
                        </p>
                        <div className="flex space-x-4">
                            <a
                                href={siteConfig.links.facebook}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-beige-300 hover:text-white transition-colors"
                                aria-label="Facebook"
                            >
                                <Facebook className="h-5 w-5" />
                            </a>
                            <a
                                href={siteConfig.links.twitter}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-beige-300 hover:text-white transition-colors"
                                aria-label="Twitter"
                            >
                                <Twitter className="h-5 w-5" />
                            </a>
                            <a
                                href={siteConfig.links.instagram}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-beige-300 hover:text-white transition-colors"
                                aria-label="Instagram"
                            >
                                <Instagram className="h-5 w-5" />
                            </a>
                            <a
                                href={siteConfig.links.linkedin}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-beige-300 hover:text-white transition-colors"
                                aria-label="LinkedIn"
                            >
                                <Linkedin className="h-5 w-5" />
                            </a>
                        </div>
                    </div>

                    {/* Services Column */}
                    <div>
                        <h3 className="text-lg font-semibold mb-4">Services</h3>
                        <ul className="space-y-2">
                            {footerNav.services.map((item) => (
                                <li key={item.href}>
                                    <Link
                                        href={item.href}
                                        className="text-beige-300 hover:text-white text-sm transition-colors"
                                    >
                                        {item.title}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Company Column */}
                    <div>
                        <h3 className="text-lg font-semibold mb-4">Company</h3>
                        <ul className="space-y-2">
                            {footerNav.company.map((item) => (
                                <li key={item.href}>
                                    <Link
                                        href={item.href}
                                        className="text-beige-300 hover:text-white text-sm transition-colors"
                                    >
                                        {item.title}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Contact Column */}
                    <div>
                        <h3 className="text-lg font-semibold mb-4">Contact</h3>
                        <ul className="space-y-3">
                            <li>
                                <a
                                    href={`mailto:${siteConfig.contact.email}`}
                                    className="flex items-center gap-2 text-beige-300 hover:text-white text-sm transition-colors"
                                >
                                    <Mail className="h-4 w-4" />
                                    {siteConfig.contact.email}
                                </a>
                            </li>
                            <li>
                                <a
                                    href={`tel:${siteConfig.contact.phone}`}
                                    className="flex items-center gap-2 text-beige-300 hover:text-white text-sm transition-colors"
                                >
                                    <Phone className="h-4 w-4" />
                                    {siteConfig.contact.phone}
                                </a>
                            </li>
                            <li className="flex items-start gap-2 text-beige-300 text-sm">
                                <MapPin className="h-4 w-4 mt-0.5 flex-shrink-0" />
                                <span>{siteConfig.company.address}</span>
                            </li>
                        </ul>
                    </div>
                </div>
            </div>

            {/* Bottom Bar */}
            <div className="border-t border-brand-400">
                <div className="container mx-auto px-4 py-4">
                    <div className="flex flex-col md:flex-row justify-between items-center gap-4">
                        <p className="text-beige-300 text-sm">
                            © {currentYear} {siteConfig.company.name}. All rights reserved.
                        </p>
                        <div className="flex flex-wrap justify-center gap-4">
                            {footerNav.legal.map((item) => (
                                <Link
                                    key={item.href}
                                    href={item.href}
                                    className="text-beige-300 hover:text-white text-sm transition-colors"
                                >
                                    {item.title}
                                </Link>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    )
}
