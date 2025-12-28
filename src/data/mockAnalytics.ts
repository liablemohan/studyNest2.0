import { Transaction, MetricData } from '@/types';

// Revenue chart data
export interface RevenueChartData {
    name: string;
    mrr: number;
    oneTime: number;
}

// User growth chart data
export interface UserGrowthChartData {
    name: string;
    users: number;
    active: number;
}

// Subscription breakdown data
export interface SubscriptionBreakdownData {
    name: string;
    value: number;
}

export const MOCK_TRANSACTIONS: Transaction[] = [
    {
        id: 'txn_001',
        userId: 'user_student_001',
        orderId: 'ord_001',
        amount: 69,
        currency: 'EUR',
        type: 'payment',
        status: 'succeeded',
        description: 'Fast-Track Banking Service',
        stripePaymentId: 'pi_mock_001',
        createdAt: new Date('2024-12-18'),
    },
    {
        id: 'txn_002',
        userId: 'user_student_001',
        orderId: 'ord_002',
        amount: 49,
        currency: 'EUR',
        type: 'payment',
        status: 'succeeded',
        description: 'Housing Search Assistance',
        stripePaymentId: 'pi_mock_002',
        createdAt: new Date('2024-11-15'),
    },
    {
        id: 'txn_003',
        userId: 'user_student_001',
        subscriptionId: 'sub_001',
        amount: 59,
        currency: 'EUR',
        type: 'subscription',
        status: 'succeeded',
        description: 'Comfort Plan - Monthly',
        createdAt: new Date('2024-12-01'),
    },
    {
        id: 'txn_004',
        userId: 'user_student_002',
        orderId: 'ord_003',
        amount: 39,
        currency: 'EUR',
        type: 'payment',
        status: 'succeeded',
        description: 'CAF Subsidy Claim',
        createdAt: new Date('2024-12-08'),
    },
    {
        id: 'txn_005',
        userId: 'user_student_002',
        subscriptionId: 'sub_002',
        amount: 390,
        currency: 'EUR',
        type: 'subscription',
        status: 'succeeded',
        description: 'Essential Plan - Annual',
        createdAt: new Date('2024-11-01'),
    },
];

export const MOCK_REVENUE_DATA: RevenueChartData[] = [
    { name: 'Jul', mrr: 8500, oneTime: 1200 },
    { name: 'Aug', mrr: 9200, oneTime: 1800 },
    { name: 'Sep', mrr: 11000, oneTime: 2500 },
    { name: 'Oct', mrr: 10500, oneTime: 1900 },
    { name: 'Nov', mrr: 11800, oneTime: 2200 },
    { name: 'Dec', mrr: 12450, oneTime: 2800 },
];

export const MOCK_USER_GROWTH_DATA: UserGrowthChartData[] = [
    { name: 'Jul', users: 180, active: 165 },
    { name: 'Aug', users: 210, active: 195 },
    { name: 'Sep', users: 245, active: 225 },
    { name: 'Oct', users: 260, active: 240 },
    { name: 'Nov', users: 275, active: 258 },
    { name: 'Dec', users: 287, active: 271 },
];

export const MOCK_SUBSCRIPTION_BREAKDOWN: SubscriptionBreakdownData[] = [
    { name: 'Starter', value: 98 },
    { name: 'Essential', value: 142 },
    { name: 'Comfort', value: 35 },
    { name: 'Premium', value: 12 },
];

export const MOCK_ADMIN_METRICS: MetricData[] = [
    {
        label: 'Monthly Recurring Revenue',
        value: '€12,450',
        change: 12.5,
        changeType: 'positive',
        description: '+€1,385 from last month',
    },
    {
        label: 'Active Subscriptions',
        value: 287,
        change: 4.4,
        changeType: 'positive',
        description: 'Starter: 98 | Essential: 142 | Comfort: 35 | Premium: 12',
    },
    {
        label: 'New Sign-ups (This Month)',
        value: 42,
        change: 23.5,
        changeType: 'positive',
        description: '+8 from last month',
    },
    {
        label: 'Active Orders',
        value: 64,
        description: 'In Progress: 42 | Action Required: 15 | Review: 7',
    },
    {
        label: 'Churn Rate',
        value: '3.2%',
        change: 0.5,
        changeType: 'negative',
        description: '+0.5% from last month',
    },
    {
        label: 'Avg Response Time',
        value: '4.2 hours',
        change: -23.6,
        changeType: 'positive',
        description: '-1.3h improvement',
    },
];

export const MOCK_RECENT_ACTIVITY = [
    {
        id: 'act_001',
        type: 'order',
        message: 'New order #ord_007 from Emma Wilson',
        timestamp: new Date('2024-12-22T14:30:00'),
    },
    {
        id: 'act_002',
        type: 'user',
        message: 'New user signup: lee.chen@student.edu',
        timestamp: new Date('2024-12-22T12:15:00'),
    },
    {
        id: 'act_003',
        type: 'payment',
        message: 'Payment of €69 received for order #ord_001',
        timestamp: new Date('2024-12-22T10:45:00'),
    },
    {
        id: 'act_004',
        type: 'order',
        message: 'Order #ord_006 status updated to "Awaiting Partner"',
        timestamp: new Date('2024-12-21T16:20:00'),
    },
    {
        id: 'act_005',
        type: 'user',
        message: 'Maria Garcia upgraded to Essential plan',
        timestamp: new Date('2024-12-21T11:00:00'),
    },
];
