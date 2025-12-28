import { Service } from '@/types';

export const MOCK_SERVICES: Service[] = [
    {
        id: 'svc_housing_search',
        name: 'Housing Search Assistance',
        slug: 'housing-search',
        category: 'housing',
        description: 'Get help finding verified, safe accommodation in your city',
        longDescription: `Our housing experts will help you navigate the French rental market, which can be challenging for international students. We partner with verified landlords and agencies to find you safe, affordable housing that meets your needs.

Our team handles:
- Searching and filtering based on your preferences
- Verifying listings and landlords
- Helping with dossier preparation
- Coordinating viewings
- Reviewing lease agreements

Average time to find housing: 2-3 weeks`,
        price: 49,
        estimatedDuration: '3-5 days',
        features: [
            'Curated housing recommendations',
            'Document checklist & preparation',
            'Landlord communication support',
            'Lease review & explanation',
            'Dossier optimization',
        ],
        requiredDocuments: ['Passport', 'Proof of enrollment', 'Bank statement'],
        includedInTiers: ['comfort', 'premium'],
        image: '/images/services/housing.jpg',
        icon: 'Home',
        popular: true,
        active: true,
    },
    {
        id: 'svc_bank_setup',
        name: 'Fast-Track Banking',
        slug: 'banking-setup',
        category: 'banking',
        description: 'Open your French bank account in 15 days instead of 45',
        longDescription: `Opening a bank account in France can take up to 45 days for international students. Our Fast-Track Banking service reduces this to just 10-15 days through our partnerships with major French banks.

What we do:
- Prepare and verify all required documents
- Book appointment at partner banks
- Provide translation assistance if needed
- Follow up on application status
- Help activate your account

Banks we work with: BNP Paribas, Société Générale, Crédit Agricole, and online banks like Boursorama and N26.`,
        price: 69,
        estimatedDuration: '10-15 days',
        features: [
            'Document preparation & verification',
            'Bank appointment booking',
            'Translation assistance',
            'Account activation follow-up',
            'Card delivery tracking',
        ],
        requiredDocuments: [
            'Passport',
            'Proof of address',
            'Student certificate',
            'Birth certificate (translated)',
        ],
        includedInTiers: ['essential', 'comfort', 'premium'],
        image: '/images/services/banking.jpg',
        icon: 'CreditCard',
        popular: true,
        active: true,
    },
    {
        id: 'svc_caf_subsidy',
        name: 'CAF Subsidy Claim',
        slug: 'caf-subsidy',
        category: 'administration',
        description: 'Navigate the French housing subsidy system and claim up to €200/month',
        longDescription: `CAF (Caisse d'Allocations Familiales) provides housing subsidies to students in France. The application process can be complex and entirely in French, but our experts will guide you through every step.

What you can receive:
- Up to €200/month in housing assistance
- Retroactive payments (up to 3 months)
- Coverage for most rental types

We handle:
- Eligibility assessment
- Complete application filing
- Document translation if needed
- Follow-up with CAF`,
        price: 39,
        estimatedDuration: '5-7 days',
        features: [
            'Eligibility assessment',
            'Complete application filing',
            'Document translation',
            'Follow-up with CAF',
            'Payment tracking',
        ],
        requiredDocuments: ['Lease agreement', 'Bank details (RIB)', 'ID/Passport'],
        includedInTiers: ['comfort', 'premium'],
        image: '/images/services/subsidy.jpg',
        icon: 'Euro',
        active: true,
    },
    {
        id: 'svc_sim_card',
        name: 'SIM Card & Mobile Setup',
        slug: 'sim-card',
        category: 'sim_transport',
        description: 'Get a French phone number and mobile plan activated quickly',
        longDescription: `Getting a French SIM card is essential for daily life, but operators often require a French bank account. We help you find the best plan and get activated even without a French bank account initially.

Options we offer:
- Prepaid SIM cards (no bank required)
- Monthly plans with best student rates
- International calling packages
- 5G/4G data plans

Operators: Orange, SFR, Free Mobile, Bouygues`,
        price: 19,
        estimatedDuration: '1-2 days',
        features: [
            'Plan comparison & recommendation',
            'Activation assistance',
            'Number porting (if applicable)',
            'Troubleshooting support',
        ],
        requiredDocuments: ['Passport', 'Proof of address (if available)'],
        includedInTiers: ['essential', 'comfort', 'premium'],
        image: '/images/services/sim.jpg',
        icon: 'Smartphone',
        active: true,
    },
    {
        id: 'svc_transport_card',
        name: 'Transport Card Setup',
        slug: 'transport-card',
        category: 'sim_transport',
        description: 'Get your Navigo card and student transport discounts activated',
        longDescription: `The Navigo pass is essential for public transport in Paris and Île-de-France. As a student under 26, you qualify for significant discounts. We help you apply for and activate your transport pass.

Available passes:
- Navigo Imagine R (50% student discount)
- Navigo Monthly/Weekly
- Vélib' (bike sharing) subscription

We also help with transport in other cities: Lyon (TCL), Toulouse (Tisséo), etc.`,
        price: 25,
        estimatedDuration: '2-3 days',
        features: [
            'Eligibility assessment',
            'Application assistance',
            'Photo requirements help',
            'Discount verification',
        ],
        requiredDocuments: ['Student card', 'ID photo', 'Proof of address'],
        includedInTiers: ['comfort', 'premium'],
        image: '/images/services/transport.jpg',
        icon: 'Train',
        active: true,
    },
    {
        id: 'svc_cv_review',
        name: 'CV Review & French Adaptation',
        slug: 'cv-review',
        category: 'job_assistance',
        description: 'Get your CV reviewed and adapted for the French job market',
        longDescription: `French CVs follow specific formatting and content rules that differ from other countries. Our career experts will review your CV and adapt it for French employers.

What we do:
- Review and critique your current CV
- Adapt format to French standards
- Optimize for ATS systems
- Translate to French (if needed)
- Cover letter template`,
        price: 35,
        estimatedDuration: '2-3 days',
        features: [
            'Professional CV review',
            'French format adaptation',
            'ATS optimization',
            'Cover letter template',
            '1 round of revisions',
        ],
        requiredDocuments: ['Current CV/Resume'],
        includedInTiers: ['comfort', 'premium'],
        image: '/images/services/cv.jpg',
        icon: 'FileText',
        active: true,
    },
    {
        id: 'svc_job_applications',
        name: 'Job Application Support',
        slug: 'job-applications',
        category: 'job_assistance',
        description: 'We help you apply to student jobs and internships',
        longDescription: `Finding a part-time job or internship in France can be challenging, especially if you don't speak French fluently. Our team helps you find and apply to suitable positions.

What's included:
- Job search based on your profile
- Application preparation
- Interview preparation tips
- Follow-up assistance`,
        price: 59,
        estimatedDuration: '1-2 weeks',
        features: [
            'Job search & matching',
            '5 tailored applications',
            'Interview preparation',
            'Follow-up support',
        ],
        requiredDocuments: ['CV', 'Student permit', 'Cover letter (we can help)'],
        includedInTiers: ['premium'],
        image: '/images/services/job.jpg',
        icon: 'Briefcase',
        active: true,
    },
    {
        id: 'svc_airport_pickup',
        name: 'Airport Pickup Coordination',
        slug: 'airport-pickup',
        category: 'personal_assistance',
        description: 'Arranged pickup from the airport to your accommodation',
        longDescription: `Arriving in a new country can be stressful. We coordinate reliable airport pickup services to take you directly to your accommodation.

Options:
- Private car (1-2 passengers)
- Shared shuttle (budget option)
- Premium vehicle

All drivers are vetted and speak English.`,
        price: 45,
        estimatedDuration: 'On arrival',
        features: [
            'Flight tracking',
            'Meet & greet service',
            'Luggage assistance',
            'Direct door-to-door service',
        ],
        includedInTiers: ['premium'],
        image: '/images/services/airport.jpg',
        icon: 'Plane',
        active: true,
    },
    {
        id: 'svc_french_buddy',
        name: 'French Language Buddy',
        slug: 'language-buddy',
        category: 'personal_assistance',
        description: 'Get matched with a French native speaker for language practice',
        longDescription: `Practice your French with a native speaker! We match you with a French student or young professional for regular conversation sessions.

What's included:
- Matching based on interests
- Weekly 1-hour sessions (4 per month)
- Conversation topics & guides
- Cultural insights`,
        price: 49,
        estimatedDuration: 'Ongoing',
        features: [
            'Personalized matching',
            '4 sessions per month',
            'Conversation guides',
            'Cultural tips',
        ],
        includedInTiers: ['premium'],
        image: '/images/services/language.jpg',
        icon: 'MessageCircle',
        active: true,
    },
    {
        id: 'svc_apartment_visit',
        name: 'Apartment Visit Accompaniment',
        slug: 'apartment-visit',
        category: 'housing',
        description: 'We accompany you to apartment viewings and help negotiate',
        longDescription: `Having trouble understanding landlords or worried about missing important details during viewings? Our team accompanies you to apartment visits.

What we do:
- Schedule viewings
- Accompany you (or visit on your behalf if you're not in France yet)
- Assess property condition
- Help negotiate terms
- Explain lease conditions`,
        price: 75,
        estimatedDuration: 'Per visit',
        features: [
            'Scheduling coordination',
            'In-person accompaniment',
            'Property assessment',
            'Negotiation support',
            'Lease explanation',
        ],
        includedInTiers: ['premium'],
        image: '/images/services/visit.jpg',
        icon: 'MapPin',
        active: true,
    },
];

export const SERVICE_CATEGORIES = [
    { id: 'housing', name: 'Housing', icon: 'Home', description: 'Find and secure your perfect home in France' },
    { id: 'banking', name: 'Banking', icon: 'CreditCard', description: 'Open bank accounts and manage finances' },
    { id: 'administration', name: 'Administration', icon: 'FileText', description: 'Navigate French bureaucracy with ease' },
    { id: 'sim_transport', name: 'SIM & Transport', icon: 'Smartphone', description: 'Get connected and mobile in France' },
    { id: 'job_assistance', name: 'Job Assistance', icon: 'Briefcase', description: 'Find work opportunities and build your career' },
    { id: 'personal_assistance', name: 'Personal Assistance', icon: 'Heart', description: 'Extra support for a smooth transition' },
];
