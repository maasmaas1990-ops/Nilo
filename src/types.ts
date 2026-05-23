export interface Tenant {
  id: string;
  name: string;
  arabicName: string;
  type: 'restaurant' | 'cafe' | 'company' | 'institution';
  subdomain: string;
  customDomain: string;
  logo: string;
  primaryColor: string;
  planId: 'basic' | 'pro' | 'advanced' | 'yearly';
  status: 'active' | 'suspended' | 'outstanding';
  createdAt: string;
  expiresAt: string;
  visitorsCount: number;
  storageUsed: number; // in GB
  ordersCount: number;
  adminEmail: string;
  businessHours: string;
  address: string;
  phone: string;
  whatsappNumber: string;
  seoDescription: string;
  featuresEnabled: {
    aiTools: boolean;
    customDomain: boolean;
    paymentIntegration: boolean;
    whatsappNotifications: boolean;
    bookingSystem: boolean;
    analytics: boolean;
  };
}

export interface Product {
  id: string;
  tenantId: string;
  name: string;
  nameEn: string;
  price: number;
  description: string;
  descriptionEn: string;
  category: string;
  categoryEn: string;
  image: string;
  isAvailable: boolean;
}

export interface Order {
  id: string;
  tenantId: string;
  type: 'order' | 'booking' | 'contact';
  customerName: string;
  customerPhone: string;
  details: string;
  detailsEn: string;
  date: string;
  status: 'pending' | 'completed' | 'cancelled';
  totalPrice?: number;
}

export interface Plan {
  id: 'basic' | 'pro' | 'advanced' | 'yearly';
  name: string;
  nameEn: string;
  price: string;
  period: string;
  periodEn: string;
  features: string[];
  featuresEn: string[];
  color: string;
  isPopular?: boolean;
}

export interface SystemLog {
  id: string;
  timestamp: string;
  category: 'auth' | 'database' | 'server' | 'tenant' | 'whatsapp';
  type: 'info' | 'warning' | 'error' | 'success';
  message: string;
  messageEn: string;
}

export interface SupportMessage {
  id: string;
  callerName: string;
  phone: string;
  msg: string;
  timestamp: string;
  planId?: 'basic' | 'pro' | 'advanced' | 'yearly';
  status: 'unread' | 'replied';
}

export interface FeatureFlags {
  enableAiAssistant: boolean;
  enableWhatsAppGateway: boolean;
  enableGeoRedundancy: boolean;
  enableDailyBackups: boolean;
  maintenanceMode: boolean;
}

export type Role = 'super_admin' | 'tenant_owner' | 'manager' | 'editor' | 'viewer';

export interface UserSession {
  email: string;
  role: Role;
  tenantId?: string; // Empty if Super Admin
  name: string;
}
