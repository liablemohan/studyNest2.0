import { NavItem } from '@/types';

export const mainNav: NavItem[] = [
    {
        title: 'Services',
        href: '/services',
    },
    {
        title: 'Housing',
        href: '/housing',
    },
    {
        title: 'Banking',
        href: '/banking',
    },
    {
        title: 'Pricing',
        href: '/pricing',
    },
    {
        title: 'Partners',
        href: '/partners',
    },
    {
        title: 'FAQ',
        href: '/faq',
    },
];

export const dashboardNav: NavItem[] = [
    {
        title: 'Dashboard',
        href: '/dashboard',
        icon: 'LayoutDashboard',
    },
    {
        title: 'My Orders',
        href: '/dashboard/orders',
        icon: 'Package',
    },
    {
        title: 'Subscription',
        href: '/dashboard/subscription',
        icon: 'CreditCard',
    },
    {
        title: 'Documents',
        href: '/dashboard/documents',
        icon: 'FileText',
    },
    {
        title: 'Transactions',
        href: '/dashboard/transactions',
        icon: 'Receipt',
    },
    {
        title: 'Account',
        href: '/dashboard/account',
        icon: 'Settings',
    },
];

export const adminNav: NavItem[] = [
    {
        title: 'Dashboard',
        href: '/admin',
        icon: 'LayoutDashboard',
    },
    {
        title: 'Users',
        href: '/admin/users',
        icon: 'Users',
    },
    {
        title: 'Orders',
        href: '/admin/orders',
        icon: 'Package',
    },
    {
        title: 'Services',
        href: '/admin/services',
        icon: 'Briefcase',
    },
    {
        title: 'Housing',
        href: '/admin/housing',
        icon: 'Home',
    },
    {
        title: 'Analytics',
        href: '/admin/analytics',
        icon: 'BarChart3',
    },
    {
        title: 'Notifications',
        href: '/admin/notifications',
        icon: 'Bell',
    },
];

export const footerNav = {
    services: [
        { title: 'Housing', href: '/housing' },
        { title: 'Banking', href: '/banking' },
        { title: 'All Services', href: '/services' },
        { title: 'Pricing', href: '/pricing' },
    ],
    company: [
        { title: 'About Us', href: '/about' },
        { title: 'FAQ', href: '/faq' },
        { title: 'Blog', href: '/blog' },
        { title: 'Contact', href: '/contact' },
    ],
    legal: [
        { title: 'Terms of Service', href: '/terms' },
        { title: 'Privacy Policy', href: '/privacy' },
        { title: 'Cookie Policy', href: '/cookies' },
    ],
};
