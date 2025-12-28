'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { Mail, Loader2, ArrowLeft, CheckCircle } from 'lucide-react'
import { toast } from 'sonner'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { forgotPasswordSchema, ForgotPasswordFormData } from '@/lib/validations'

export default function ForgotPasswordPage() {
    const [isSubmitted, setIsSubmitted] = useState(false)

    const {
        register,
        handleSubmit,
        formState: { errors, isSubmitting },
    } = useForm<ForgotPasswordFormData>({
        resolver: zodResolver(forgotPasswordSchema),
    })

    const onSubmit = async (data: ForgotPasswordFormData) => {
        try {
            // Simulate API call
            await new Promise(resolve => setTimeout(resolve, 1000))
            setIsSubmitted(true)
            toast.success('Reset link sent!')
        } catch (error) {
            toast.error('Failed to send reset link')
        }
    }

    if (isSubmitted) {
        return (
            <div className="text-center">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                    <CheckCircle className="h-8 w-8 text-green-600" />
                </div>
                <h1 className="text-2xl font-display font-bold text-foreground mb-2">
                    Check Your Email
                </h1>
                <p className="text-muted-foreground mb-8">
                    We've sent a password reset link to your email address.
                    The link will expire in 1 hour.
                </p>
                <div className="space-y-4">
                    <Button
                        variant="outline"
                        className="w-full h-12"
                        onClick={() => setIsSubmitted(false)}
                    >
                        Try another email
                    </Button>
                    <Link href="/login">
                        <Button variant="ghost" className="w-full">
                            <ArrowLeft className="mr-2 h-4 w-4" />
                            Back to Sign In
                        </Button>
                    </Link>
                </div>
            </div>
        )
    }

    return (
        <div>
            <div className="text-center mb-8">
                <h1 className="text-2xl font-display font-bold text-foreground mb-2">
                    Forgot Password?
                </h1>
                <p className="text-muted-foreground">
                    No worries! Enter your email and we'll send you a reset link.
                </p>
            </div>

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                <div className="space-y-2">
                    <Label htmlFor="email">Email</Label>
                    <div className="relative">
                        <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                        <Input
                            id="email"
                            type="email"
                            placeholder="you@example.com"
                            className="pl-10 h-12"
                            {...register('email')}
                        />
                    </div>
                    {errors.email && (
                        <p className="text-sm text-red-500">{errors.email.message}</p>
                    )}
                </div>

                <Button
                    type="submit"
                    className="w-full h-12 bg-brand-500 hover:bg-brand-600"
                    disabled={isSubmitting}
                >
                    {isSubmitting ? (
                        <>
                            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                            Sending link...
                        </>
                    ) : (
                        'Send Reset Link'
                    )}
                </Button>
            </form>

            <Link href="/login">
                <Button variant="ghost" className="w-full mt-4">
                    <ArrowLeft className="mr-2 h-4 w-4" />
                    Back to Sign In
                </Button>
            </Link>
        </div>
    )
}
