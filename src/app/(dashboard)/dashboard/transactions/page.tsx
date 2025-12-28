'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import {
    CreditCard, ArrowUpRight, ArrowDownLeft, Search, Filter,
    Download, Calendar, TrendingUp, TrendingDown, Receipt
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'

type Transaction = {
    id: string
    description: string
    amount: number
    type: 'payment' | 'refund' | 'subscription'
    status: 'completed' | 'pending' | 'failed'
    date: string
    method: string
}

const mockTransactions: Transaction[] = [
    {
        id: 'TXN-001',
        description: 'Housing Search Service',
        amount: 49.99,
        type: 'payment',
        status: 'completed',
        date: '2024-12-28',
        method: 'Visa •••• 4242'
    },
    {
        id: 'TXN-002',
        description: 'Premium Subscription - January',
        amount: 29.99,
        type: 'subscription',
        status: 'completed',
        date: '2024-12-25',
        method: 'Visa •••• 4242'
    },
    {
        id: 'TXN-003',
        description: 'Bank Account Setup Fee',
        amount: 19.99,
        type: 'payment',
        status: 'pending',
        date: '2024-12-22',
        method: 'Mastercard •••• 5555'
    },
    {
        id: 'TXN-004',
        description: 'Partial Refund - Housing',
        amount: -15.00,
        type: 'refund',
        status: 'completed',
        date: '2024-12-18',
        method: 'Visa •••• 4242'
    },
    {
        id: 'TXN-005',
        description: 'Admin Service Bundle',
        amount: 79.99,
        type: 'payment',
        status: 'completed',
        date: '2024-12-15',
        method: 'Visa •••• 4242'
    },
    {
        id: 'TXN-006',
        description: 'Premium Subscription - December',
        amount: 29.99,
        type: 'subscription',
        status: 'completed',
        date: '2024-11-25',
        method: 'Visa •••• 4242'
    }
]

const typeStyles = {
    payment: { label: 'Payment', color: 'bg-blue-500/10 text-blue-600', icon: ArrowUpRight },
    refund: { label: 'Refund', color: 'bg-green-500/10 text-green-600', icon: ArrowDownLeft },
    subscription: { label: 'Subscription', color: 'bg-purple-500/10 text-purple-600', icon: CreditCard }
}

const statusStyles = {
    completed: { label: 'Completed', color: 'bg-green-500/10 text-green-600' },
    pending: { label: 'Pending', color: 'bg-yellow-500/10 text-yellow-600' },
    failed: { label: 'Failed', color: 'bg-red-500/10 text-red-600' }
}

export default function TransactionsPage() {
    const [transactions] = useState<Transaction[]>(mockTransactions)
    const [searchQuery, setSearchQuery] = useState('')

    const filteredTransactions = transactions.filter(txn =>
        txn.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        txn.id.toLowerCase().includes(searchQuery.toLowerCase())
    )

    const totalSpent = transactions
        .filter(t => t.status === 'completed' && t.amount > 0)
        .reduce((sum, t) => sum + t.amount, 0)

    const totalRefunds = Math.abs(
        transactions
            .filter(t => t.status === 'completed' && t.amount < 0)
            .reduce((sum, t) => sum + t.amount, 0)
    )

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-display font-bold text-brand-500">
                        Transactions
                    </h1>
                    <p className="text-muted-foreground">
                        View your payment history and invoices
                    </p>
                </div>
                <Button variant="outline">
                    <Download className="w-4 h-4 mr-2" />
                    Export CSV
                </Button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="p-6 rounded-xl bg-white border border-border"
                >
                    <div className="flex items-center justify-between mb-4">
                        <span className="text-sm text-muted-foreground">Total Spent</span>
                        <TrendingUp className="w-4 h-4 text-green-500" />
                    </div>
                    <p className="text-3xl font-bold text-brand-500">€{totalSpent.toFixed(2)}</p>
                    <p className="text-xs text-muted-foreground mt-1">All time</p>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 }}
                    className="p-6 rounded-xl bg-white border border-border"
                >
                    <div className="flex items-center justify-between mb-4">
                        <span className="text-sm text-muted-foreground">Total Refunds</span>
                        <TrendingDown className="w-4 h-4 text-blue-500" />
                    </div>
                    <p className="text-3xl font-bold text-brand-500">€{totalRefunds.toFixed(2)}</p>
                    <p className="text-xs text-muted-foreground mt-1">All time</p>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                    className="p-6 rounded-xl bg-white border border-border"
                >
                    <div className="flex items-center justify-between mb-4">
                        <span className="text-sm text-muted-foreground">Transactions</span>
                        <Receipt className="w-4 h-4 text-purple-500" />
                    </div>
                    <p className="text-3xl font-bold text-brand-500">{transactions.length}</p>
                    <p className="text-xs text-muted-foreground mt-1">Total count</p>
                </motion.div>
            </div>

            {/* Search */}
            <div className="flex gap-4">
                <div className="relative flex-1">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                    <Input
                        placeholder="Search transactions..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="pl-10"
                    />
                </div>
                <Button variant="outline">
                    <Filter className="w-4 h-4 mr-2" />
                    Filter
                </Button>
            </div>

            {/* Transactions List */}
            <div className="bg-white rounded-xl border border-border overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full">
                        <thead className="bg-muted/50">
                            <tr>
                                <th className="text-left text-xs font-medium text-muted-foreground px-4 py-3">Transaction</th>
                                <th className="text-left text-xs font-medium text-muted-foreground px-4 py-3">Type</th>
                                <th className="text-left text-xs font-medium text-muted-foreground px-4 py-3">Status</th>
                                <th className="text-left text-xs font-medium text-muted-foreground px-4 py-3">Date</th>
                                <th className="text-left text-xs font-medium text-muted-foreground px-4 py-3">Method</th>
                                <th className="text-right text-xs font-medium text-muted-foreground px-4 py-3">Amount</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-border">
                            {filteredTransactions.map((txn) => {
                                const TypeIcon = typeStyles[txn.type].icon
                                return (
                                    <motion.tr
                                        key={txn.id}
                                        initial={{ opacity: 0 }}
                                        animate={{ opacity: 1 }}
                                        className="hover:bg-muted/30 transition-colors"
                                    >
                                        <td className="px-4 py-3">
                                            <div className="flex items-center gap-3">
                                                <div className="w-10 h-10 rounded-lg bg-brand-50 flex items-center justify-center">
                                                    <TypeIcon className="w-5 h-5 text-brand-500" />
                                                </div>
                                                <div>
                                                    <p className="font-medium text-sm">{txn.description}</p>
                                                    <p className="text-xs text-muted-foreground">{txn.id}</p>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="px-4 py-3">
                                            <Badge className={typeStyles[txn.type].color}>
                                                {typeStyles[txn.type].label}
                                            </Badge>
                                        </td>
                                        <td className="px-4 py-3">
                                            <Badge className={statusStyles[txn.status].color}>
                                                {statusStyles[txn.status].label}
                                            </Badge>
                                        </td>
                                        <td className="px-4 py-3">
                                            <div className="flex items-center gap-2 text-sm text-muted-foreground">
                                                <Calendar className="w-3 h-3" />
                                                {new Date(txn.date).toLocaleDateString()}
                                            </div>
                                        </td>
                                        <td className="px-4 py-3 text-sm text-muted-foreground">
                                            {txn.method}
                                        </td>
                                        <td className="px-4 py-3 text-right">
                                            <span className={`font-semibold ${txn.amount < 0 ? 'text-green-600' : 'text-brand-500'}`}>
                                                {txn.amount < 0 ? '+' : '-'}€{Math.abs(txn.amount).toFixed(2)}
                                            </span>
                                        </td>
                                    </motion.tr>
                                )
                            })}
                        </tbody>
                    </table>
                </div>

                {filteredTransactions.length === 0 && (
                    <div className="p-12 text-center">
                        <Receipt className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                        <h3 className="text-lg font-medium mb-2">No transactions found</h3>
                        <p className="text-muted-foreground">
                            {searchQuery ? 'Try a different search term' : 'Your transaction history will appear here'}
                        </p>
                    </div>
                )}
            </div>
        </div>
    )
}
