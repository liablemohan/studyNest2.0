export interface Partner {
    id: string
    slug: string
    name: string
    logo: string
    category: 'banking' | 'housing' | 'telecom' | 'transport' | 'insurance' | 'other'
    type: string
    tagline: string
    description: string
    website: string
    founded: string
    headquarters: string
    studentBenefits: string[]
    services: Array<{
        name: string
        description: string
        price?: string
    }>
    contact: {
        email?: string
        phone?: string
        address?: string
    }
    socialLinks: {
        facebook?: string
        twitter?: string
        instagram?: string
        linkedin?: string
    }
    testimonial?: {
        quote: string
        author: string
        role: string
    }
    featured: boolean
    rating: number
    studentsServed: number
}

export const MOCK_PARTNERS: Partner[] = [
    {
        id: '1',
        slug: 'bnp-paribas',
        name: 'BNP Paribas',
        logo: '🏦',
        category: 'banking',
        type: 'Traditional Bank',
        tagline: 'The bank for a changing world',
        description: 'BNP Paribas is one of the largest banks in Europe and a leading provider of financial services. With over 200 years of history, we offer comprehensive banking solutions tailored for international students in France, including dedicated student accounts, multi-currency options, and exclusive partnerships with universities.',
        website: 'https://www.bnpparibas.fr',
        founded: '1848',
        headquarters: 'Paris, France',
        studentBenefits: [
            'No account maintenance fees for students under 25',
            'Free international transfers (up to 5/month)',
            'Dedicated student advisor',
            'Mobile banking app with instant notifications',
            '€80 welcome bonus for new accounts',
            'Partner discounts at 500+ retailers',
        ],
        services: [
            { name: 'Student Current Account', description: 'Fee-free account with Visa card', price: '€0/month' },
            { name: 'Savings Account', description: 'Competitive interest rates for students', price: '1.5% APY' },
            { name: 'Student Loan', description: 'Flexible student loans with deferred payment', price: 'From 0.9% APR' },
            { name: 'Insurance Bundle', description: 'Home and liability insurance package', price: '€8/month' },
        ],
        contact: {
            email: 'students@bnpparibas.fr',
            phone: '+33 1 40 14 45 46',
            address: '16 Boulevard des Italiens, 75009 Paris',
        },
        socialLinks: {
            facebook: 'https://facebook.com/bnpparibas',
            twitter: 'https://twitter.com/bnpparibas',
            instagram: 'https://instagram.com/bnpparibas',
            linkedin: 'https://linkedin.com/company/bnpparibas',
        },
        testimonial: {
            quote: 'Opening my account through StudyNest with BNP Paribas was incredibly smooth. I had my card in just 10 days!',
            author: 'Maria Rodriguez',
            role: 'Student at Sciences Po Paris',
        },
        featured: true,
        rating: 4.7,
        studentsServed: 850,
    },
    {
        id: '2',
        slug: 'societe-generale',
        name: 'Société Générale',
        logo: '🏛️',
        category: 'banking',
        type: 'Traditional Bank',
        tagline: 'Building together the banking of tomorrow',
        description: 'Société Générale is a leading European financial services group. We provide innovative banking solutions for international students, with a strong focus on digital services and personalized support to help you manage your finances during your studies in France.',
        website: 'https://www.societegenerale.fr',
        founded: '1864',
        headquarters: 'Paris, France',
        studentBenefits: [
            'Free Visa Classic card for students',
            'Overdraft facility up to €500',
            '24/7 customer support in English',
            'Cash back on everyday purchases',
            'Free Apple Pay / Google Pay',
        ],
        services: [
            { name: 'Sobrio Student', description: 'All-in-one student banking package', price: '€0/month' },
            { name: 'Multi-currency Account', description: 'Hold EUR, USD, GBP in one account', price: '€2/month' },
            { name: 'Travel Insurance', description: 'Coverage for trips back home', price: '€5/month' },
        ],
        contact: {
            email: 'contact@socgen.com',
            phone: '+33 1 42 14 20 00',
            address: '29 Boulevard Haussmann, 75009 Paris',
        },
        socialLinks: {
            facebook: 'https://facebook.com/societegenerale',
            twitter: 'https://twitter.com/SocieteGenerale',
            linkedin: 'https://linkedin.com/company/societe-generale',
        },
        featured: true,
        rating: 4.5,
        studentsServed: 620,
    },
    {
        id: '3',
        slug: 'boursorama',
        name: 'Boursorama Banque',
        logo: '📱',
        category: 'banking',
        type: 'Online Bank',
        tagline: 'The most affordable bank',
        description: 'Boursorama is France\'s leading online bank, offering 100% digital banking with zero fees. Perfect for tech-savvy international students who prefer managing everything from their smartphone.',
        website: 'https://www.boursorama.com',
        founded: '1995',
        headquarters: 'Boulogne-Billancourt, France',
        studentBenefits: [
            'Absolutely zero banking fees',
            'Free Visa Premier card',
            'Instant account opening (15 minutes)',
            'No minimum balance required',
            '€150 welcome bonus',
        ],
        services: [
            { name: 'Welcome Account', description: 'Free current account with premium card', price: '€0/month' },
            { name: 'Savings Account', description: 'Flexible savings with no lock-in', price: '2% APY' },
        ],
        contact: {
            email: 'service-client@boursorama.fr',
            phone: '+33 1 46 09 49 49',
        },
        socialLinks: {
            twitter: 'https://twitter.com/bouraborsa',
            facebook: 'https://facebook.com/Boursorama',
        },
        featured: true,
        rating: 4.8,
        studentsServed: 480,
    },
    {
        id: '4',
        slug: 'studapart',
        name: 'Studapart',
        logo: '🏠',
        category: 'housing',
        type: 'Student Housing Platform',
        tagline: 'Find your student home',
        description: 'Studapart is the leading student housing platform in France, partnering with 400+ universities and grandes écoles. We offer verified listings, secure payments, and dedicated support for international students.',
        website: 'https://www.studapart.com',
        founded: '2013',
        headquarters: 'Paris, France',
        studentBenefits: [
            'Verified landlords only',
            'Virtual tours available',
            'Flexible lease terms',
            'English-speaking support',
            'Secure deposit handling',
            'Move-in assistance',
        ],
        services: [
            { name: 'Standard Search', description: 'Access to all verified listings', price: 'Free' },
            { name: 'Premium Search', description: 'Priority access + dedicated agent', price: '€49 one-time' },
            { name: 'Garantme Guarantee', description: 'Rent guarantee for no-guarantor situations', price: '3.5% of rent' },
        ],
        contact: {
            email: 'hello@studapart.com',
            phone: '+33 1 84 80 45 00',
            address: '128 Rue La Boétie, 75008 Paris',
        },
        socialLinks: {
            facebook: 'https://facebook.com/studapart',
            instagram: 'https://instagram.com/studapart',
            linkedin: 'https://linkedin.com/company/studapart',
        },
        testimonial: {
            quote: 'Studapart helped me find a great apartment near my university in just 2 weeks. The verification process gave me peace of mind.',
            author: 'Ahmed Hassan',
            role: 'Student at HEC Paris',
        },
        featured: true,
        rating: 4.6,
        studentsServed: 1200,
    },
    {
        id: '5',
        slug: 'orange',
        name: 'Orange France',
        logo: '📶',
        category: 'telecom',
        type: 'Mobile & Internet',
        tagline: 'Life changes with Orange',
        description: 'Orange is France\'s largest telecommunications operator, offering the best network coverage and exclusive student plans. Stay connected with family back home with our international calling packages.',
        website: 'https://www.orange.fr',
        founded: '1994',
        headquarters: 'Paris, France',
        studentBenefits: [
            '50% discount on first 6 months',
            'Unlimited calls to 50+ countries',
            '100GB 5G data',
            'Free Netflix subscription (12 months)',
            'No commitment student plans',
        ],
        services: [
            { name: 'Série Spéciale Étudiants', description: '100GB + unlimited calls', price: '€9.99/month' },
            { name: 'Open International', description: 'Unlimited international calls', price: '€5/month add-on' },
            { name: 'Livebox Fibre', description: 'High-speed home internet', price: '€22.99/month' },
        ],
        contact: {
            email: 'contact@orange.fr',
            phone: '3900',
            address: '78 Rue Olivier de Serres, 75015 Paris',
        },
        socialLinks: {
            facebook: 'https://facebook.com/orange',
            twitter: 'https://twitter.com/orange',
            instagram: 'https://instagram.com/orange',
        },
        featured: false,
        rating: 4.3,
        studentsServed: 750,
    },
    {
        id: '6',
        slug: 'ratp',
        name: 'RATP',
        logo: '🚇',
        category: 'transport',
        type: 'Public Transport',
        tagline: 'Moving Paris forward',
        description: 'RATP operates the Paris metro, buses, and trams. We offer special Imagine R passes for students, providing unlimited travel across the Île-de-France region at discounted rates.',
        website: 'https://www.ratp.fr',
        founded: '1949',
        headquarters: 'Paris, France',
        studentBenefits: [
            'Imagine R annual pass (50% discount)',
            'Unlimited metro, bus, tram, RER',
            'Valid across all Île-de-France zones',
            'Monthly payment option',
            'Lost card replacement included',
        ],
        services: [
            { name: 'Imagine R Étudiant', description: 'Annual unlimited travel pass', price: '€350/year' },
            { name: 'Navigo Easy', description: 'Pay-as-you-go travel', price: '€2/journey' },
        ],
        contact: {
            email: 'relation.clients@ratp.fr',
            phone: '3424',
            address: '54 Quai de la Rapée, 75012 Paris',
        },
        socialLinks: {
            twitter: 'https://twitter.com/RATP',
            facebook: 'https://facebook.com/RATP',
        },
        featured: false,
        rating: 4.2,
        studentsServed: 2000,
    },
]

export const PARTNER_CATEGORIES = [
    { id: 'banking', name: 'Banking', icon: '🏦' },
    { id: 'housing', name: 'Housing', icon: '🏠' },
    { id: 'telecom', name: 'Telecom', icon: '📱' },
    { id: 'transport', name: 'Transport', icon: '🚇' },
    { id: 'insurance', name: 'Insurance', icon: '🛡️' },
    { id: 'other', name: 'Other', icon: '📦' },
]

export function getPartnerBySlug(slug: string): Partner | undefined {
    return MOCK_PARTNERS.find(p => p.slug === slug)
}

export function getPartnersByCategory(category: Partner['category']): Partner[] {
    return MOCK_PARTNERS.filter(p => p.category === category)
}

export function getFeaturedPartners(): Partner[] {
    return MOCK_PARTNERS.filter(p => p.featured)
}
