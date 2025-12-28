// Core user types
export type UserRole = 'student' | 'admin';

export interface User {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  phone?: string;
  role: UserRole;
  avatar?: string;
  createdAt: Date;
  updatedAt: Date;
  subscription?: Subscription;
  profile?: StudentProfile;
}

export interface StudentProfile {
  userId: string;
  nationality: string;
  university?: string;
  courseStartDate?: Date;
  arrivalDate?: Date;
  preferredLanguage: 'en' | 'fr';
  emergencyContact?: {
    name: string;
    phone: string;
    relationship: string;
  };
}

// Subscription types
export type SubscriptionTier = 'starter' | 'essential' | 'comfort' | 'premium';
export type SubscriptionStatus = 'active' | 'cancelled' | 'past_due' | 'trialing';
export type BillingInterval = 'monthly' | 'annual';

export interface SubscriptionPackage {
  id: string;
  tier: SubscriptionTier;
  name: string;
  description: string;
  monthlyPrice: number;
  annualPrice: number;
  features: string[];
  limitations?: string[];
  recommended?: boolean;
  badge?: string;
}

export interface Subscription {
  id: string;
  userId: string;
  packageId: string;
  tier: SubscriptionTier;
  status: SubscriptionStatus;
  billingInterval: BillingInterval;
  currentPeriodStart: Date;
  currentPeriodEnd: Date;
  cancelAtPeriodEnd: boolean;
  stripeSubscriptionId?: string;
  stripeCustomerId?: string;
}

// Service types
export type ServiceCategory = 
  | 'housing' 
  | 'banking' 
  | 'administration' 
  | 'sim_transport' 
  | 'job_assistance'
  | 'personal_assistance';

export interface Service {
  id: string;
  name: string;
  slug: string;
  category: ServiceCategory;
  description: string;
  longDescription?: string;
  price: number;
  estimatedDuration?: string;
  features: string[];
  requiredDocuments?: string[];
  includedInTiers: SubscriptionTier[];
  image?: string;
  icon?: string;
  popular?: boolean;
  active: boolean;
}

// Housing types
export type HousingType = 'studio' | 'apartment' | 'shared' | 'residence';
export type HousingStatus = 'available' | 'reserved' | 'rented';

export interface Housing {
  id: string;
  title: string;
  type: HousingType;
  address: string;
  city: string;
  postalCode: string;
  coordinates?: {
    lat: number;
    lng: number;
  };
  price: number;
  deposit: number;
  size: number;
  rooms: number;
  bathrooms: number;
  furnished: boolean;
  petsAllowed: boolean;
  smokingAllowed: boolean;
  description: string;
  amenities: string[];
  nearbyTransport?: string[];
  images: string[];
  availableFrom: Date;
  status: HousingStatus;
  verified: boolean;
  partnerId?: string;
  createdAt: Date;
}

// Order types
export type OrderStatus = 
  | 'payment_received'
  | 'documents_requested'
  | 'documents_review'
  | 'in_progress'
  | 'action_required'
  | 'awaiting_partner'
  | 'completed'
  | 'delivered';

export type OrderType = 'service' | 'housing' | 'subscription';

export interface Document {
  id: string;
  name: string;
  url: string;
  size: number;
  mimeType: string;
  uploadedAt: Date;
  uploadedBy: string;
}

export interface StatusHistoryItem {
  status: OrderStatus;
  timestamp: Date;
  note?: string;
  updatedBy?: string;
}

export interface Order {
  id: string;
  userId: string;
  type: OrderType;
  serviceId?: string;
  housingId?: string;
  subscriptionId?: string;
  status: OrderStatus;
  price: number;
  currency: string;
  paymentStatus: 'pending' | 'paid' | 'failed' | 'refunded';
  paymentIntentId?: string;
  notes?: string;
  adminNotes?: string;
  requiredDocuments?: string[];
  uploadedDocuments?: Document[];
  deliverables?: Document[];
  statusHistory: StatusHistoryItem[];
  createdAt: Date;
  updatedAt: Date;
  completedAt?: Date;
}

// Transaction type
export interface Transaction {
  id: string;
  userId: string;
  orderId?: string;
  subscriptionId?: string;
  amount: number;
  currency: string;
  type: 'payment' | 'refund' | 'subscription';
  status: 'succeeded' | 'pending' | 'failed';
  description: string;
  stripePaymentId?: string;
  createdAt: Date;
}

// Testimonial type
export interface Testimonial {
  id: string;
  name: string;
  university: string;
  country: string;
  avatar?: string;
  quote: string;
  rating: number;
  package: SubscriptionTier;
}

// API types
export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: {
    message: string;
    code?: string;
  };
  meta?: {
    page?: number;
    limit?: number;
    total?: number;
    totalPages?: number;
  };
}

export interface PaginationParams {
  page?: number;
  limit?: number;
  sortBy?: string;
  sortOrder?: 'asc' | 'desc';
}

export interface FilterParams {
  search?: string;
  category?: string;
  status?: string;
  dateFrom?: string;
  dateTo?: string;
}

// Navigation types
export interface NavItem {
  title: string;
  href: string;
  icon?: string;
  badge?: string;
  children?: NavItem[];
}

// Chart data types for admin
export interface ChartData {
  name: string;
  value: number;
  [key: string]: string | number;
}

export interface MetricData {
  label: string;
  value: number | string;
  change?: number;
  changeType?: 'positive' | 'negative' | 'neutral';
  description?: string;
}
