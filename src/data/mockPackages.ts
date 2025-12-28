import { SubscriptionPackage } from '@/types';

export const SUBSCRIPTION_PACKAGES: SubscriptionPackage[] = [
    {
        id: 'pkg_starter',
        tier: 'starter',
        name: 'Starter',
        description: 'Perfect for independent students who want community access',
        monthlyPrice: 20,
        annualPrice: 200,
        features: [
            'Community forum access',
            'Monthly group Q&A sessions',
            'Digital resource library',
            'Partner discounts (10-15%)',
            'Email support (48h response)',
        ],
        limitations: [
            'No personal advisory',
            'No priority support',
        ],
    },
    {
        id: 'pkg_essential',
        tier: 'essential',
        name: 'Essential',
        description: 'All the basics to get settled in France smoothly',
        monthlyPrice: 39,
        annualPrice: 390,
        features: [
            'Everything in Starter',
            'Banking fast-track assistance',
            'SIM card activation help',
            'Housing search support',
            'Basic job board access',
            'Admin process guides',
            'Email support (24h response)',
        ],
        recommended: true,
        badge: 'Most Popular',
    },
    {
        id: 'pkg_comfort',
        tier: 'comfort',
        name: 'Comfort',
        description: 'Live worry-free with priority support and personal guidance',
        monthlyPrice: 59,
        annualPrice: 590,
        features: [
            'Everything in Essential',
            'Priority verified housing (booking assistance)',
            'Subsidy claim support (CAF, housing aid)',
            'Transportation setup (Navigo, bike)',
            'Resume review + 3 job applications',
            'Personal advisor (2 consultations/month)',
            'Priority event access',
            'WhatsApp support (12h response)',
        ],
    },
    {
        id: 'pkg_premium',
        tier: 'premium',
        name: 'Premium',
        description: 'White-glove service for a seamless transition',
        monthlyPrice: 75,
        annualPrice: 750,
        features: [
            'Everything in Comfort',
            'Concierge service (unlimited messaging)',
            'Airport pickup coordination',
            'French language buddy matching',
            'Exclusive networking events',
            'Apartment visit accompaniment',
            'Job placement (5 applications + interview prep)',
            'Cultural integration workshops',
            '24/7 emergency support line',
        ],
        badge: 'Premium',
    },
];

export const PACKAGE_FEATURES_COMPARISON = [
    {
        feature: 'Community Forum Access',
        starter: true,
        essential: true,
        comfort: true,
        premium: true
    },
    {
        feature: 'Digital Resource Library',
        starter: true,
        essential: true,
        comfort: true,
        premium: true
    },
    {
        feature: 'Partner Discounts',
        starter: '10-15%',
        essential: '15-20%',
        comfort: '20-25%',
        premium: '25-30%'
    },
    {
        feature: 'Email Support Response',
        starter: '48h',
        essential: '24h',
        comfort: '12h',
        premium: '4h'
    },
    {
        feature: 'Banking Fast-Track',
        starter: false,
        essential: true,
        comfort: true,
        premium: true
    },
    {
        feature: 'SIM Card Activation',
        starter: false,
        essential: true,
        comfort: true,
        premium: true
    },
    {
        feature: 'Housing Search Support',
        starter: false,
        essential: 'Basic',
        comfort: 'Priority',
        premium: 'VIP'
    },
    {
        feature: 'CAF Subsidy Support',
        starter: false,
        essential: false,
        comfort: true,
        premium: true
    },
    {
        feature: 'Personal Advisor',
        starter: false,
        essential: false,
        comfort: '2/month',
        premium: 'Unlimited'
    },
    {
        feature: 'WhatsApp Support',
        starter: false,
        essential: false,
        comfort: true,
        premium: true
    },
    {
        feature: 'Airport Pickup Coordination',
        starter: false,
        essential: false,
        comfort: false,
        premium: true
    },
    {
        feature: '24/7 Emergency Support',
        starter: false,
        essential: false,
        comfort: false,
        premium: true
    },
];
