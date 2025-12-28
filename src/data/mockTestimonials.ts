import { Testimonial } from '@/types';

export const MOCK_TESTIMONIALS: Testimonial[] = [
    {
        id: 'test_001',
        name: 'Sarah Johnson',
        university: 'Sciences Po Paris',
        country: 'United States',
        avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150',
        quote: "StudyNest made my transition to France incredibly smooth. The banking fast-track saved me weeks of waiting, and my advisor was always just a message away. I couldn't have done it without them!",
        rating: 5,
        package: 'comfort',
    },
    {
        id: 'test_002',
        name: 'Carlos Rodriguez',
        university: 'HEC Paris',
        country: 'Mexico',
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150',
        quote: 'The housing search assistance was a lifesaver. They found me a verified apartment in Le Marais within 2 weeks. The whole team is super responsive and professional.',
        rating: 5,
        package: 'premium',
    },
    {
        id: 'test_003',
        name: 'Yuki Tanaka',
        university: 'Sorbonne University',
        country: 'Japan',
        avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150',
        quote: "As a first-time international student, I was overwhelmed by the French bureaucracy. StudyNest's Essential plan gave me all the support I needed to get settled quickly.",
        rating: 4,
        package: 'essential',
    },
    {
        id: 'test_004',
        name: 'Ahmed Hassan',
        university: 'ESSEC Business School',
        country: 'Egypt',
        avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150',
        quote: 'The CAF subsidy support alone saved me over €1,500 per year. The team helped me navigate the complex application process and I started receiving payments within a month.',
        rating: 5,
        package: 'comfort',
    },
    {
        id: 'test_005',
        name: 'Emma Williams',
        university: 'ESCP Business School',
        country: 'Australia',
        avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150',
        quote: "Premium was worth every euro. The airport pickup, language buddy, and 24/7 support made me feel like I had friends in France before I even arrived.",
        rating: 5,
        package: 'premium',
    },
    {
        id: 'test_006',
        name: 'Li Wei',
        university: 'École Polytechnique',
        country: 'China',
        avatar: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=150',
        quote: 'The Starter plan is perfect if you want community access and basic resources. The monthly Q&A sessions answered all my questions about life in France.',
        rating: 4,
        package: 'starter',
    },
];

export const STATS = [
    {
        value: '2,000+',
        label: 'Students Helped',
        description: 'International students from 50+ countries',
    },
    {
        value: '45 → 15',
        label: 'Days Banking',
        description: 'Reduced banking setup time by 67%',
    },
    {
        value: '95%',
        label: 'Satisfaction Rate',
        description: 'Based on student feedback',
    },
    {
        value: '500+',
        label: 'Verified Housing',
        description: 'Safe, verified accommodations',
    },
];

export const FEATURES = [
    {
        id: 'housing',
        title: 'Verified Housing',
        description: 'Access our database of verified, safe accommodations near your university. No scams, no surprises.',
        icon: 'Home',
    },
    {
        id: 'banking',
        title: 'Fast-Track Banking',
        description: 'Open your French bank account in 15 days instead of 45. We handle all the paperwork.',
        icon: 'CreditCard',
    },
    {
        id: 'admin',
        title: 'Admin Support',
        description: 'From CAF subsidies to visa renewals, we guide you through French bureaucracy step by step.',
        icon: 'FileText',
    },
    {
        id: 'jobs',
        title: 'Job Assistance',
        description: 'CV reviews, interview prep, and job matching to help you find part-time work or internships.',
        icon: 'Briefcase',
    },
    {
        id: 'community',
        title: 'Student Community',
        description: 'Join events, meet other international students, and build your network in France.',
        icon: 'Users',
    },
    {
        id: 'support',
        title: '24/7 Support',
        description: 'Emergency support line and dedicated advisors who understand what you need.',
        icon: 'Headphones',
    },
];

export const HOW_IT_WORKS = [
    {
        step: 1,
        title: 'Choose Your Package',
        description: 'Select the plan that fits your needs, from basic community access to full concierge service.',
        icon: 'ClipboardCheck',
    },
    {
        step: 2,
        title: 'Upload Documents',
        description: 'Securely upload your documents. We tell you exactly what you need for each service.',
        icon: 'Upload',
    },
    {
        step: 3,
        title: 'We Handle Everything',
        description: 'Sit back while our team handles the paperwork, appointments, and follow-ups.',
        icon: 'Sparkles',
    },
    {
        step: 4,
        title: 'Start Your Journey',
        description: 'Arrive in France stress-free with your housing, banking, and admin sorted.',
        icon: 'Plane',
    },
];

export const FAQ_ITEMS = [
    {
        question: 'When should I sign up for StudyNest?',
        answer: 'We recommend signing up 2-3 months before your arrival in France. This gives us enough time to help with housing search, bank account setup, and other preparations. However, we can also help if you are already in France!',
    },
    {
        question: 'Can I upgrade my plan later?',
        answer: 'Yes! You can upgrade your plan at any time. When you upgrade, you will get immediate access to all the additional features. The price difference will be prorated for your current billing period.',
    },
    {
        question: 'What if I need to cancel?',
        answer: 'You can cancel your subscription at any time. For monthly plans, your access continues until the end of the current month. For annual plans, you can request a prorated refund for unused months within the first 3 months.',
    },
    {
        question: 'Do you help students in cities other than Paris?',
        answer: 'Absolutely! While we have the most housing options in Paris, our services work for students in Lyon, Toulouse, Bordeaux, Nice, Marseille, and other major French cities. Our banking and admin services work nationwide.',
    },
    {
        question: 'Is the housing verified?',
        answer: 'Yes, all housing listed on StudyNest goes through our verification process. We check the property, verify the landlord, and ensure there are no scams. Properties marked as "Verified" have been personally visited by our team.',
    },
    {
        question: 'How fast is the banking fast-track really?',
        answer: 'On average, our students get their French bank account opened in 10-15 days, compared to 30-45 days for students who apply on their own. We achieve this through partnerships with major French banks and by ensuring all documents are correctly prepared.',
    },
    {
        question: 'Can I use StudyNest services without a subscription?',
        answer: 'Some services are available for one-time purchase without a subscription. However, subscribers get significant discounts (up to 50% off) and certain services are only available to specific subscription tiers.',
    },
    {
        question: 'What languages do you support?',
        answer: 'Our platform and support team work in English and French. Most of our students are English speakers, and all our services include translation assistance when needed for French paperwork.',
    },
];
