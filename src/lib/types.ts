export type Language = "bn" | "en";

export type BusinessCategory =
  | "ecommerce"
  | "healthcare"
  | "education"
  | "hospitality"
  | "restaurant"
  | "realestate"
  | "wellness"
  | "agency"
  | "dentist"
  | "portfolio"
  | "services";

export interface HealthcareDoctor {
  id: string;
  name: string;
  degree: string;
  bmdcNumber: string;
  specialty: string;
  chamberSchedule: string;
  visitFee: number;
  image: string;
  availableToday: boolean;
}

export interface DiagnosticTest {
  id: string;
  name: string;
  department: string;
  price: number;
  reportTime: string;
  homeSampleAvailable: boolean;
}

export interface HealthcareProfile {
  facilityType: "hospital" | "diagnostic" | "clinic" | "dental";
  emergencyPhone: string;
  ambulancePhone: string;
  departments: string[];
  doctors: HealthcareDoctor[];
  diagnosticTests: DiagnosticTest[];
  stats: {
    doctors: string;
    patientsServed: string;
    departments: string;
    emergency: string;
  };
}

export interface BrandedAppConfig {
  enabled: boolean;
  appName: string;
  shortName: string;
  tagline: string;
  audience: "patient" | "student" | "client";
  accentColor?: string;
}

export interface BookingRequest {
  id: string;
  bookingNumber: string;
  type:
    | "appointment"
    | "home_sample"
    | "admission"
    | "room_booking"
    | "table_reservation"
    | "site_visit"
    | "consultation";
  customerName: string;
  customerPhone: string;
  customerAgeOrClass?: string;
  doctorOrDepartment: string;
  preferredDate: string;
  notes?: string;
  feeBdt?: number;
  status: "pending" | "confirmed" | "completed" | "cancelled";
  source: "website" | "branded_app";
  createdAt: string;
}

export interface EducationNotice {
  id: string;
  title: string;
  date: string;
  badge: string;
  details: string;
}

export interface EducationTeacher {
  id: string;
  name: string;
  designation: string;
  subject: string;
  image: string;
}

export interface EducationProfile {
  institutionType: "school" | "college" | "madrasa" | "university" | "coaching";
  eiinNumber?: string;
  establishedYear?: string;
  admissionOpen: boolean;
  admissionHeadline: string;
  notices: EducationNotice[];
  teachers: EducationTeacher[];
  stats: {
    students: string;
    teachers: string;
    passRate: string;
    years: string;
  };
}

export type ThemeId =
  | "glass"
  | "minimal"
  | "editorial"
  | "noir"
  | "bento"
  | "brutalist"
  | "organic"
  | "flash";

export type PlanId = "trial" | "starter" | "pro" | "elite";

export interface ProductVariant {
  name: string;
  options: string[];
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  nameEn: string;
  description: string;
  descriptionEn: string;
  price: number;
  compareAtPrice?: number;
  category: string;
  images: string[];
  variants: ProductVariant[];
  stock: number;
  lowStockThreshold: number;
  productType: "physical" | "digital" | "resell";
  upsellProductIds: string[];
  featured?: boolean;
  badge?: string;
}

export interface LandingPage {
  id: string;
  slug: string;
  title: string;
  titleEn: string;
  subtitle: string;
  subtitleEn: string;
  heroImage: string;
  productId?: string;
  price: number;
  compareAtPrice?: number;
  benefits: string[];
  testimonials: { name: string; location: string; text: string; rating: number }[];
  faqs: { q: string; a: string }[];
  urgencyMinutes: number;
  views: number;
  ordersCount: number;
  lastVisitedAt: string;
  inactivityWarnedAt?: string | null;
  keepConfirmed?: boolean;
  status: "active" | "warning" | "archived";
  createdAt: string;
}

export interface OrderItem {
  productId: string;
  name: string;
  price: number;
  quantity: number;
  variant?: string;
  image?: string;
  isUpsell?: boolean;
}

export interface Order {
  id: string;
  orderNumber: string;
  customerName: string;
  customerPhone: string;
  customerEmail?: string;
  customerAddress: string;
  deliveryArea: "inside_dhaka" | "sub_dhaka" | "outside_dhaka";
  deliveryCharge: number;
  items: OrderItem[];
  upsellAdded?: boolean;
  subtotal: number;
  discount: number;
  couponCode?: string;
  total: number;
  paymentMethod:
    | "cod"
    | "advance_delivery"
    | "bkash"
    | "nagad"
    | "upay"
    | "sslcommerz";
  paymentStatus: "pending" | "partial_paid" | "paid";
  TransactionId?: string;
  orderStatus:
    | "pending"
    | "confirmed"
    | "shipped"
    | "delivered"
    | "cancelled"
    | "returned";
  courier: "steadfast" | "pathao" | "redx" | "paperfly" | "carrybee" | null;
  trackingCode?: string;
  riskScore: number;
  riskLevel: "low" | "medium" | "high";
  riskReasons: string[];
  courierSuccessRatio: number;
  verifiedHuman: boolean;
  ipAddress: string;
  deviceFingerprint: string;
  sourcePage: string;
  createdAt: string;
}

export interface IncompleteOrder {
  id: string;
  customerName: string;
  customerPhone: string;
  customerAddress: string;
  items: OrderItem[];
  total: number;
  sourcePage: string;
  recovered: boolean;
  updatedAt: string;
}

export interface AnalyticsVisit {
  id: string;
  sessionId: string;
  visitorId: string;
  path: string;
  pageTitle: string;
  loadTimeMs: number;
  stayDurationSec: number;
  addedToCart: boolean;
  initiatedCheckout: boolean;
  ordered: boolean;
  device: "mobile" | "desktop";
  timestamp: string;
}

export interface TrackingEventLog {
  id: string;
  eventId: string;
  eventName:
    | "PageView"
    | "ViewContent"
    | "AddToCart"
    | "InitiateCheckout"
    | "Purchase";
  platforms: string[];
  deduplicated: boolean;
  mode: "browser+server" | "browser_only";
  value?: number;
  status: "delivered" | "queued";
  timestamp: string;
}

export interface MarketingConfig {
  metaPixelId: string;
  metaCapiToken: string;
  metaTestEventCode: string;
  metaDomainVerify: string;
  ga4MeasurementId: string;
  ga4ApiSecret: string;
  gtmContainerId: string;
  gtmServerUrl: string;
  tiktokPixelId: string;
  tiktokAccessToken: string;
  tiktokTestCode: string;
  customHeadScript: string;
  serverSideEnabled: boolean;
  eventLogs: TrackingEventLog[];
}

export interface KnowledgeSource {
  id: string;
  title: string;
  type: "google_sheet" | "google_doc" | "google_drive" | "custom_note";
  url: string;
  syncedContent: string;
  lastSyncedAt: string;
}

export interface AiTrainingConfig {
  assistantName: string;
  autoReplyEnabled: boolean;
  tone: "friendly_bn" | "professional_bn" | "bilingual";
  customInstructions: string;
  messengerConnected: boolean;
  messengerPageName: string;
  whatsappConnected: boolean;
  whatsappNumber: string;
  instagramConnected: boolean;
  geminiApiKey?: string;
  groqApiKey?: string;
  openRouterApiKey?: string;
  knowledgeSources: KnowledgeSource[];
}

export interface InboxMessage {
  id: string;
  sender: "customer" | "ai" | "merchant";
  text: string;
  timestamp: string;
}

export interface InboxThread {
  id: string;
  channel: "messenger" | "whatsapp" | "instagram" | "webchat";
  customerName: string;
  customerHandle: string;
  unread: boolean;
  aiHandled: boolean;
  messages: InboxMessage[];
  updatedAt: string;
}

export interface BrandColorScheme {
  presetId: string;
  primary: string;
  secondary: string;
  background: string;
  surface: string;
  text: string;
  buttonBg: string;
  buttonText: string;
  headerBg: string;
  headerText: string;
  footerBg: string;
  footerText: string;
}

export interface PlatformSettings {
  bkashNumber: string;
  bkashType: "Personal" | "Merchant" | "Agent";
  nagadNumber: string;
  nagadType: "Personal" | "Merchant" | "Agent";
  rocketNumber: string;
  bankName: string;
  bankAccountName: string;
  bankAccountNumber: string;
  bankBranch: string;
  sslcommerzStoreId: string;
  sslcommerzActive: boolean;
  supportWhatsapp: string;
  supportMessenger: string;
  supportEmail: string;
  apkDownloadUrl: string;
  globalGeminiApiKey: string;
  globalGroqApiKey: string;
}

export interface SubscriptionPaymentRequest {
  id: string;
  userId: string;
  userName: string;
  userEmail: string;
  userPhone: string;
  siteSlug: string;
  siteName: string;
  planId: PlanId;
  amountBdt: number;
  paymentMethod: "bkash" | "nagad" | "rocket" | "bank" | "sslcommerz";
  senderNumber: string;
  trxId: string;
  status: "pending" | "approved" | "rejected";
  adminNote?: string;
  createdAt: string;
  reviewedAt?: string;
}

export interface EmailRecord {
  id: string;
  toEmail: string;
  subject: string;
  type:
    | "site_created"
    | "first_order"
    | "trial_expiring"
    | "unused_landing_page"
    | "password_reset"
    | "order_alert"
    | "subscription_submitted"
    | "subscription_approved";
  bodyHtml: string;
  bodyPreview: string;
  sentVia: "smtp" | "system_outbox";
  createdAt: string;
}

export interface AppNotification {
  id: string;
  title: string;
  message: string;
  type: "order" | "warning" | "milestone" | "system" | "fraud";
  read: boolean;
  actionLabel?: string;
  actionLandingPageId?: string;
  soundType?: "order_chime" | "milestone_fanfare" | "fraud_alert" | "zimi_pulse";
  createdAt: string;
}

export interface Coupon {
  code: string;
  discountType: "percent" | "fixed";
  value: number;
  minOrder: number;
  active: boolean;
}

export interface StoreSite {
  id: string;
  ownerId: string;
  slug: string;
  customDomain?: string;
  name: string;
  nameEn: string;
  tagline: string;
  taglineEn: string;
  category: BusinessCategory;
  logoText: string;
  bannerTitle: string;
  bannerTitleEn: string;
  bannerSubtitle: string;
  bannerSubtitleEn: string;
  bannerImage: string;
  bannerCta: string;
  bannerCtaEn: string;
  aboutUs: string;
  aboutUsEn: string;
  phone: string;
  whatsapp: string;
  email: string;
  address: string;
  socialLinks: {
    facebook: string;
    instagram: string;
    youtube: string;
    tiktok: string;
  };
  deliveryCharges: {
    insideDhaka: number;
    subDhaka: number;
    outsideDhaka: number;
  };
  paymentMethods: {
    cod: boolean;
    advanceDeliveryOnly: boolean;
    bkash: boolean;
    bkashNumber: string;
    nagad: boolean;
    nagadNumber: string;
    sslcommerz: boolean;
  };
  antiFakeOrderConfig: {
    enabled: boolean;
    courierRatioCheck: boolean;
    minCourierSuccessPercent: number;
    velocityLimitPerHour: number;
    conditionalChallengeOnHighRisk: boolean;
  };
  blockedPhones: string[];
  blockedIps: string[];
  coupons: Coupon[];
  themes: {
    home: ThemeId;
    product: ThemeId;
    thankYou: ThemeId;
  };
  motionStyle?: "cinematic" | "calm" | "off";
  colorScheme?: BrandColorScheme;
  educationProfile?: EducationProfile;
  healthcareProfile?: HealthcareProfile;
  brandedApp?: BrandedAppConfig;
  bookings?: BookingRequest[];
  customBrief?: string;
  referenceUrl?: string;
  inlineEdits?: Record<string, string>;
  categories: string[];
  products: Product[];
  landingPages: LandingPage[];
  orders: Order[];
  incompleteOrders: IncompleteOrder[];
  visits: AnalyticsVisit[];
  marketing: MarketingConfig;
  aiConfig: AiTrainingConfig;
  inbox: InboxThread[];
  notifications: AppNotification[];
  defaultLanguage: Language;
  createdAt: string;
}

export interface UserAccount {
  id: string;
  name: string;
  email: string;
  phone: string;
  role?: "super_admin" | "merchant";
  suspended?: boolean;
  passwordHash: string;
  passwordVersion: number;
  resetTokenHash?: string | null;
  resetTokenExpiresAt?: string | null;
  planId: PlanId;
  trialStartedAt: string;
  trialEndsAt: string;
  aiActionsUsed: number;
  notificationsEnabled: boolean;
  customSoundEnabled: boolean;
  createdAt: string;
}

export interface WebgoriDatabase {
  users: UserAccount[];
  sites: StoreSite[];
  emails: EmailRecord[];
  platformSettings?: PlatformSettings;
  subscriptionPayments?: SubscriptionPaymentRequest[];
}
