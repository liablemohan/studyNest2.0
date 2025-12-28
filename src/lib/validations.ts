import { z } from 'zod'

// Auth schemas
export const loginSchema = z.object({
    email: z.string().email('Please enter a valid email address'),
    password: z.string().min(8, 'Password must be at least 8 characters'),
})

export const signupSchema = z.object({
    firstName: z.string().min(2, 'First name must be at least 2 characters'),
    lastName: z.string().min(2, 'Last name must be at least 2 characters'),
    email: z.string().email('Please enter a valid email address'),
    password: z
        .string()
        .min(8, 'Password must be at least 8 characters')
        .regex(/[A-Z]/, 'Password must contain at least one uppercase letter')
        .regex(/[a-z]/, 'Password must contain at least one lowercase letter')
        .regex(/[0-9]/, 'Password must contain at least one number'),
    confirmPassword: z.string(),
    acceptTerms: z.boolean().refine(val => val === true, {
        message: 'You must accept the terms and conditions',
    }),
}).refine(data => data.password === data.confirmPassword, {
    message: 'Passwords do not match',
    path: ['confirmPassword'],
})

export const forgotPasswordSchema = z.object({
    email: z.string().email('Please enter a valid email address'),
})

export const resetPasswordSchema = z.object({
    password: z
        .string()
        .min(8, 'Password must be at least 8 characters')
        .regex(/[A-Z]/, 'Password must contain at least one uppercase letter')
        .regex(/[a-z]/, 'Password must contain at least one lowercase letter')
        .regex(/[0-9]/, 'Password must contain at least one number'),
    confirmPassword: z.string(),
}).refine(data => data.password === data.confirmPassword, {
    message: 'Passwords do not match',
    path: ['confirmPassword'],
})

// Profile schemas
export const profileSchema = z.object({
    firstName: z.string().min(2, 'First name must be at least 2 characters'),
    lastName: z.string().min(2, 'Last name must be at least 2 characters'),
    phone: z.string().optional(),
    nationality: z.string().optional(),
    university: z.string().optional(),
    preferredLanguage: z.enum(['en', 'fr']).default('en'),
})

export const emergencyContactSchema = z.object({
    name: z.string().min(2, 'Name is required'),
    phone: z.string().min(10, 'Please enter a valid phone number'),
    relationship: z.string().min(2, 'Relationship is required'),
})

// Contact/booking schemas
export const bookingRequestSchema = z.object({
    propertyId: z.string(),
    message: z.string().min(10, 'Please include a message (at least 10 characters)'),
    preferredDate: z.string().optional(),
    phone: z.string().min(10, 'Please enter a valid phone number'),
})

export const contactSchema = z.object({
    name: z.string().min(2, 'Name is required'),
    email: z.string().email('Please enter a valid email address'),
    subject: z.string().min(5, 'Subject must be at least 5 characters'),
    message: z.string().min(20, 'Message must be at least 20 characters'),
})

// Admin schemas
export const orderStatusUpdateSchema = z.object({
    status: z.enum([
        'payment_received',
        'documents_requested',
        'documents_review',
        'in_progress',
        'action_required',
        'awaiting_partner',
        'completed',
        'delivered',
    ]),
    note: z.string().optional(),
    notifyStudent: z.boolean().default(true),
})

export const serviceSchema = z.object({
    name: z.string().min(3, 'Name must be at least 3 characters'),
    slug: z.string().min(3, 'Slug must be at least 3 characters'),
    category: z.enum([
        'housing',
        'banking',
        'administration',
        'sim_transport',
        'job_assistance',
        'personal_assistance',
    ]),
    description: z.string().min(20, 'Description must be at least 20 characters'),
    price: z.number().min(0, 'Price must be positive'),
    estimatedDuration: z.string().optional(),
    features: z.array(z.string()).min(1, 'At least one feature is required'),
    requiredDocuments: z.array(z.string()).optional(),
    active: z.boolean().default(true),
})

export const housingSchema = z.object({
    title: z.string().min(5, 'Title must be at least 5 characters'),
    type: z.enum(['studio', 'apartment', 'shared', 'residence']),
    address: z.string().min(5, 'Address is required'),
    city: z.string().min(2, 'City is required'),
    postalCode: z.string().min(4, 'Postal code is required'),
    price: z.number().min(1, 'Price is required'),
    deposit: z.number().min(0, 'Deposit must be positive'),
    size: z.number().min(1, 'Size is required'),
    rooms: z.number().min(1, 'At least 1 room is required'),
    bathrooms: z.number().min(1, 'At least 1 bathroom is required'),
    furnished: z.boolean().default(true),
    petsAllowed: z.boolean().default(false),
    smokingAllowed: z.boolean().default(false),
    description: z.string().min(50, 'Description must be at least 50 characters'),
    amenities: z.array(z.string()),
    availableFrom: z.string(),
})

export const notificationSchema = z.object({
    title: z.string().min(5, 'Title must be at least 5 characters'),
    message: z.string().min(10, 'Message must be at least 10 characters'),
    targetAudience: z.enum(['all', 'students', 'subscribers', 'specific']),
    specificUserIds: z.array(z.string()).optional(),
})

// Type exports
export type LoginFormData = z.infer<typeof loginSchema>
export type SignupFormData = z.infer<typeof signupSchema>
export type ForgotPasswordFormData = z.infer<typeof forgotPasswordSchema>
export type ResetPasswordFormData = z.infer<typeof resetPasswordSchema>
export type ProfileFormData = z.infer<typeof profileSchema>
export type EmergencyContactFormData = z.infer<typeof emergencyContactSchema>
export type BookingRequestFormData = z.infer<typeof bookingRequestSchema>
export type ContactFormData = z.infer<typeof contactSchema>
export type OrderStatusUpdateFormData = z.infer<typeof orderStatusUpdateSchema>
export type ServiceFormData = z.infer<typeof serviceSchema>
export type HousingFormData = z.infer<typeof housingSchema>
export type NotificationFormData = z.infer<typeof notificationSchema>
