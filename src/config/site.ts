export const siteConfig = {
    name: 'StudyNest',
    description: 'Your All-in-One Guide to Student Life in France',
    tagline: 'Housing, banking, admin—simplified.',
    url: process.env.NEXT_PUBLIC_APP_URL || 'https://studynest.com',
    ogImage: '/images/og-image.jpg',
    links: {
        twitter: 'https://twitter.com/studynest',
        instagram: 'https://instagram.com/studynest',
        linkedin: 'https://linkedin.com/company/studynest',
        facebook: 'https://facebook.com/studynest',
    },
    contact: {
        email: 'hello@studynest.com',
        support: 'support@studynest.com',
        phone: '+33 1 23 45 67 89',
        whatsapp: '+33612345678',
    },
    company: {
        name: 'StudyNest SAS',
        address: '123 Rue de la Innovation, 75001 Paris, France',
        vatNumber: 'FR12345678901',
    },
};

export type SiteConfig = typeof siteConfig;
