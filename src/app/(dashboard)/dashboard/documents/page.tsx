'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import {
    FileText, Upload, Download, Trash2, Eye, Search, Filter,
    File, FileCheck, FileClock, AlertCircle, Plus
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'

type Document = {
    id: string
    name: string
    type: 'passport' | 'visa' | 'housing' | 'bank' | 'insurance' | 'other'
    status: 'verified' | 'pending' | 'expired'
    uploadedAt: string
    size: string
}

const mockDocuments: Document[] = [
    {
        id: '1',
        name: 'Passport_Scan.pdf',
        type: 'passport',
        status: 'verified',
        uploadedAt: '2024-12-15',
        size: '2.4 MB'
    },
    {
        id: '2',
        name: 'Student_Visa_2024.pdf',
        type: 'visa',
        status: 'verified',
        uploadedAt: '2024-12-10',
        size: '1.8 MB'
    },
    {
        id: '3',
        name: 'Housing_Contract.pdf',
        type: 'housing',
        status: 'pending',
        uploadedAt: '2024-12-20',
        size: '3.2 MB'
    },
    {
        id: '4',
        name: 'Bank_Statement_Nov.pdf',
        type: 'bank',
        status: 'verified',
        uploadedAt: '2024-12-01',
        size: '890 KB'
    },
    {
        id: '5',
        name: 'Health_Insurance.pdf',
        type: 'insurance',
        status: 'expired',
        uploadedAt: '2024-06-15',
        size: '1.1 MB'
    }
]

const typeLabels = {
    passport: { label: 'Passport', color: 'bg-blue-500/20 text-blue-400' },
    visa: { label: 'Visa', color: 'bg-purple-500/20 text-purple-400' },
    housing: { label: 'Housing', color: 'bg-green-500/20 text-green-400' },
    bank: { label: 'Bank', color: 'bg-yellow-500/20 text-yellow-400' },
    insurance: { label: 'Insurance', color: 'bg-pink-500/20 text-pink-400' },
    other: { label: 'Other', color: 'bg-gray-500/20 text-gray-400' }
}

const statusIcons = {
    verified: { icon: FileCheck, color: 'text-green-500' },
    pending: { icon: FileClock, color: 'text-yellow-500' },
    expired: { icon: AlertCircle, color: 'text-red-500' }
}

export default function DocumentsPage() {
    const [documents] = useState<Document[]>(mockDocuments)
    const [searchQuery, setSearchQuery] = useState('')
    const [selectedType, setSelectedType] = useState<string | null>(null)

    const filteredDocs = documents.filter(doc => {
        const matchesSearch = doc.name.toLowerCase().includes(searchQuery.toLowerCase())
        const matchesType = !selectedType || doc.type === selectedType
        return matchesSearch && matchesType
    })

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-display font-bold text-brand-500">
                        My Documents
                    </h1>
                    <p className="text-muted-foreground">
                        Upload and manage your important documents
                    </p>
                </div>
                <Button className="bg-brand-500 hover:bg-brand-600">
                    <Upload className="w-4 h-4 mr-2" />
                    Upload Document
                </Button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {[
                    { label: 'Total Documents', value: documents.length, icon: FileText },
                    { label: 'Verified', value: documents.filter(d => d.status === 'verified').length, icon: FileCheck },
                    { label: 'Pending', value: documents.filter(d => d.status === 'pending').length, icon: FileClock },
                    { label: 'Expired', value: documents.filter(d => d.status === 'expired').length, icon: AlertCircle }
                ].map((stat, i) => (
                    <motion.div
                        key={stat.label}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: i * 0.1 }}
                        className="p-4 rounded-xl bg-white border border-border"
                    >
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-lg bg-brand-50 flex items-center justify-center">
                                <stat.icon className="w-5 h-5 text-brand-500" />
                            </div>
                            <div>
                                <p className="text-2xl font-bold text-brand-500">{stat.value}</p>
                                <p className="text-xs text-muted-foreground">{stat.label}</p>
                            </div>
                        </div>
                    </motion.div>
                ))}
            </div>

            {/* Filters */}
            <div className="flex flex-col sm:flex-row gap-4">
                <div className="relative flex-1">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                    <Input
                        placeholder="Search documents..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="pl-10"
                    />
                </div>
                <div className="flex gap-2 flex-wrap">
                    <Button
                        variant={selectedType === null ? 'default' : 'outline'}
                        size="sm"
                        onClick={() => setSelectedType(null)}
                    >
                        All
                    </Button>
                    {Object.entries(typeLabels).map(([key, { label }]) => (
                        <Button
                            key={key}
                            variant={selectedType === key ? 'default' : 'outline'}
                            size="sm"
                            onClick={() => setSelectedType(key)}
                        >
                            {label}
                        </Button>
                    ))}
                </div>
            </div>

            {/* Documents List */}
            <div className="bg-white rounded-xl border border-border overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full">
                        <thead className="bg-muted/50">
                            <tr>
                                <th className="text-left text-xs font-medium text-muted-foreground px-4 py-3">Document</th>
                                <th className="text-left text-xs font-medium text-muted-foreground px-4 py-3">Type</th>
                                <th className="text-left text-xs font-medium text-muted-foreground px-4 py-3">Status</th>
                                <th className="text-left text-xs font-medium text-muted-foreground px-4 py-3">Uploaded</th>
                                <th className="text-left text-xs font-medium text-muted-foreground px-4 py-3">Size</th>
                                <th className="text-right text-xs font-medium text-muted-foreground px-4 py-3">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-border">
                            {filteredDocs.map((doc) => {
                                const StatusIcon = statusIcons[doc.status].icon
                                return (
                                    <motion.tr
                                        key={doc.id}
                                        initial={{ opacity: 0 }}
                                        animate={{ opacity: 1 }}
                                        className="hover:bg-muted/30 transition-colors"
                                    >
                                        <td className="px-4 py-3">
                                            <div className="flex items-center gap-3">
                                                <div className="w-8 h-8 rounded-lg bg-brand-50 flex items-center justify-center">
                                                    <File className="w-4 h-4 text-brand-500" />
                                                </div>
                                                <span className="font-medium text-sm">{doc.name}</span>
                                            </div>
                                        </td>
                                        <td className="px-4 py-3">
                                            <Badge className={typeLabels[doc.type].color}>
                                                {typeLabels[doc.type].label}
                                            </Badge>
                                        </td>
                                        <td className="px-4 py-3">
                                            <div className="flex items-center gap-2">
                                                <StatusIcon className={`w-4 h-4 ${statusIcons[doc.status].color}`} />
                                                <span className="text-sm capitalize">{doc.status}</span>
                                            </div>
                                        </td>
                                        <td className="px-4 py-3 text-sm text-muted-foreground">
                                            {new Date(doc.uploadedAt).toLocaleDateString()}
                                        </td>
                                        <td className="px-4 py-3 text-sm text-muted-foreground">
                                            {doc.size}
                                        </td>
                                        <td className="px-4 py-3">
                                            <div className="flex items-center justify-end gap-1">
                                                <Button variant="ghost" size="icon" className="h-8 w-8">
                                                    <Eye className="w-4 h-4" />
                                                </Button>
                                                <Button variant="ghost" size="icon" className="h-8 w-8">
                                                    <Download className="w-4 h-4" />
                                                </Button>
                                                <Button variant="ghost" size="icon" className="h-8 w-8 text-red-500 hover:text-red-600">
                                                    <Trash2 className="w-4 h-4" />
                                                </Button>
                                            </div>
                                        </td>
                                    </motion.tr>
                                )
                            })}
                        </tbody>
                    </table>
                </div>

                {filteredDocs.length === 0 && (
                    <div className="p-12 text-center">
                        <FileText className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                        <h3 className="text-lg font-medium mb-2">No documents found</h3>
                        <p className="text-muted-foreground mb-4">
                            {searchQuery ? 'Try a different search term' : 'Upload your first document to get started'}
                        </p>
                        <Button>
                            <Plus className="w-4 h-4 mr-2" />
                            Upload Document
                        </Button>
                    </div>
                )}
            </div>
        </div>
    )
}
