'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import {
    User, Mail, Phone, MapPin, Camera, Shield, Bell,
    CreditCard, LogOut, Save, Eye, EyeOff, Check
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Switch } from '@/components/ui/switch'
import { useAuth } from '@/context/AuthContext'

export default function AccountPage() {
    const { user, logout } = useAuth()
    const [isSaving, setIsSaving] = useState(false)
    const [showPassword, setShowPassword] = useState(false)
    const [saved, setSaved] = useState(false)

    const [profile, setProfile] = useState({
        firstName: user?.firstName || 'John',
        lastName: user?.lastName || 'Doe',
        email: user?.email || 'john.doe@example.com',
        phone: '+33 6 12 34 56 78',
        address: '123 Rue de la Paix, Paris 75002',
        currentPassword: '',
        newPassword: '',
        confirmPassword: ''
    })

    const [notifications, setNotifications] = useState({
        email: true,
        push: true,
        sms: false,
        marketing: false
    })

    const handleSave = async () => {
        setIsSaving(true)
        await new Promise(resolve => setTimeout(resolve, 1000))
        setIsSaving(false)
        setSaved(true)
        setTimeout(() => setSaved(false), 3000)
    }

    return (
        <div className="space-y-6 max-w-4xl">
            {/* Header */}
            <div>
                <h1 className="text-2xl font-display font-bold text-brand-500 dark:text-gold-400">
                    Account Settings
                </h1>
                <p className="text-muted-foreground">
                    Manage your profile, security, and preferences
                </p>
            </div>

            {/* Profile Section */}
            <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-white dark:bg-brand-800 rounded-xl border border-border p-6 transition-colors"
            >
                <h2 className="text-lg font-semibold mb-6 flex items-center gap-2 text-foreground">
                    <User className="w-5 h-5 text-brand-500 dark:text-gold-400" />
                    Personal Information
                </h2>

                {/* Avatar */}
                <div className="flex items-center gap-6 mb-6">
                    <div className="relative">
                        <div className="w-20 h-20 rounded-full bg-brand-100 flex items-center justify-center">
                            <span className="text-2xl font-bold text-brand-500">
                                {profile.firstName.charAt(0)}{profile.lastName.charAt(0)}
                            </span>
                        </div>
                        <button className="absolute -bottom-1 -right-1 w-8 h-8 rounded-full bg-brand-500 text-white flex items-center justify-center hover:bg-brand-600 transition-colors">
                            <Camera className="w-4 h-4" />
                        </button>
                    </div>
                    <div>
                        <p className="font-medium">{profile.firstName} {profile.lastName}</p>
                        <p className="text-sm text-muted-foreground">{profile.email}</p>
                    </div>
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                    <div>
                        <label className="block text-sm font-medium mb-2">First Name</label>
                        <Input
                            value={profile.firstName}
                            onChange={(e) => setProfile({ ...profile, firstName: e.target.value })}
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium mb-2">Last Name</label>
                        <Input
                            value={profile.lastName}
                            onChange={(e) => setProfile({ ...profile, lastName: e.target.value })}
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium mb-2">Email Address</label>
                        <div className="relative">
                            <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                            <Input
                                type="email"
                                value={profile.email}
                                onChange={(e) => setProfile({ ...profile, email: e.target.value })}
                                className="pl-10"
                            />
                        </div>
                    </div>
                    <div>
                        <label className="block text-sm font-medium mb-2">Phone Number</label>
                        <div className="relative">
                            <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                            <Input
                                value={profile.phone}
                                onChange={(e) => setProfile({ ...profile, phone: e.target.value })}
                                className="pl-10"
                            />
                        </div>
                    </div>
                    <div className="md:col-span-2">
                        <label className="block text-sm font-medium mb-2">Address</label>
                        <div className="relative">
                            <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                            <Input
                                value={profile.address}
                                onChange={(e) => setProfile({ ...profile, address: e.target.value })}
                                className="pl-10"
                            />
                        </div>
                    </div>
                </div>
            </motion.div>

            {/* Security Section */}
            <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="bg-white dark:bg-brand-800 rounded-xl border border-border p-6 transition-colors"
            >
                <h2 className="text-lg font-semibold mb-6 flex items-center gap-2 text-foreground">
                    <Shield className="w-5 h-5 text-brand-500 dark:text-gold-400" />
                    Security
                </h2>

                <div className="space-y-4">
                    <div>
                        <label className="block text-sm font-medium mb-2">Current Password</label>
                        <div className="relative">
                            <Input
                                type={showPassword ? 'text' : 'password'}
                                value={profile.currentPassword}
                                onChange={(e) => setProfile({ ...profile, currentPassword: e.target.value })}
                                placeholder="Enter current password"
                            />
                            <button
                                type="button"
                                onClick={() => setShowPassword(!showPassword)}
                                className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground"
                            >
                                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                            </button>
                        </div>
                    </div>
                    <div className="grid md:grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-medium mb-2">New Password</label>
                            <Input
                                type="password"
                                value={profile.newPassword}
                                onChange={(e) => setProfile({ ...profile, newPassword: e.target.value })}
                                placeholder="Enter new password"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium mb-2">Confirm New Password</label>
                            <Input
                                type="password"
                                value={profile.confirmPassword}
                                onChange={(e) => setProfile({ ...profile, confirmPassword: e.target.value })}
                                placeholder="Confirm new password"
                            />
                        </div>
                    </div>
                </div>
            </motion.div>

            {/* Notifications Section */}
            <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="bg-white dark:bg-brand-800 rounded-xl border border-border p-6 transition-colors"
            >
                <h2 className="text-lg font-semibold mb-6 flex items-center gap-2 text-foreground">
                    <Bell className="w-5 h-5 text-brand-500 dark:text-gold-400" />
                    Notifications
                </h2>

                <div className="space-y-4">
                    {[
                        { key: 'email', label: 'Email Notifications', desc: 'Receive updates via email' },
                        { key: 'push', label: 'Push Notifications', desc: 'Browser push notifications' },
                        { key: 'sms', label: 'SMS Notifications', desc: 'Text message alerts' },
                        { key: 'marketing', label: 'Marketing Emails', desc: 'News, tips, and promotions' }
                    ].map((item) => (
                        <div key={item.key} className="flex items-center justify-between py-2">
                            <div>
                                <p className="font-medium text-sm">{item.label}</p>
                                <p className="text-xs text-muted-foreground">{item.desc}</p>
                            </div>
                            <Switch
                                checked={notifications[item.key as keyof typeof notifications]}
                                onCheckedChange={(checked) =>
                                    setNotifications({ ...notifications, [item.key]: checked })
                                }
                            />
                        </div>
                    ))}
                </div>
            </motion.div>

            {/* Actions */}
            <div className="flex items-center justify-between pt-4">
                <Button
                    variant="outline"
                    className="text-red-600 hover:text-red-700 hover:bg-red-50"
                    onClick={() => logout()}
                >
                    <LogOut className="w-4 h-4 mr-2" />
                    Sign Out
                </Button>

                <Button
                    onClick={handleSave}
                    disabled={isSaving}
                    className="bg-brand-500 hover:bg-brand-600"
                >
                    {saved ? (
                        <>
                            <Check className="w-4 h-4 mr-2" />
                            Saved!
                        </>
                    ) : isSaving ? (
                        'Saving...'
                    ) : (
                        <>
                            <Save className="w-4 h-4 mr-2" />
                            Save Changes
                        </>
                    )}
                </Button>
            </div>
        </div>
    )
}
