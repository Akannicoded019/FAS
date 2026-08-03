export type Role = 'customer' | 'admin';

export interface Profile {
  id: string;
  email: string;
  full_name: string | null;
  phone: string | null;
  avatar_url: string | null;
  role: Role | null;
  created_at: string;
  updated_at: string | null;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  description: string | null;
  image_url: string | null;
  created_at: string;
}

export interface Brand {
  id: string;
  name: string;
  slug: string;
  logo_url: string | null;
  country: string | null;
  created_at: string;
}

export interface Product {
  id: string;
  name: string;
  slug: string;
  description: string | null;
  category_id: string | null;
  brand_id: string | null;
  price: number;
  compare_at_price: number | null;
  cost: number | null;
  currency: string | null;
  sku: string | null;
  barcode: string | null;
  stock: number;
  low_stock_threshold: number | null;
  sizes: string[];
  colors: string[];
  images: string[];
  featured: boolean;
  best_seller: boolean;
  new_arrival: boolean;
  on_sale: boolean;
  rating: number;
  rating_count: number;
  status: string | null;
  created_at: string;
  updated_at: string | null;
  category?: Category;
  brand?: Brand;
}

export interface ProductVariant {
  id: string;
  product_id: string;
  size: string | null;
  color: string | null;
  sku: string | null;
  stock: number;
}

export interface Review {
  id: string;
  product_id: string;
  user_id: string;
  rating: number;
  title: string | null;
  comment: string | null;
  created_at: string;
  profiles?: { full_name: string | null } | null;
}

export interface Address {
  id: string;
  user_id: string;
  full_name: string;
  phone: string;
  line1: string;
  line2: string | null;
  city: string;
  state: string;
  postal_code: string | null;
  country: string | null;
  is_default: boolean | null;
  created_at: string;
}

export interface OrderItem {
  id: string;
  order_id: string;
  product_id: string | null;
  name: string;
  image_url: string | null;
  size: string | null;
  color: string | null;
  price: number;
  quantity: number;
  subtotal: number;
}

export interface Order {
  id: string;
  user_id: string | null;
  order_number: string;
  status: string;
  subtotal: number;
  discount: number;
  shipping: number;
  tax: number;
  total: number;
  currency: string | null;
  coupon_code: string | null;
  payment_method: string | null;
  payment_status: string | null;
  payment_reference: string | null;
  shipping_address: Record<string, unknown> | null;
  billing_address: Record<string, unknown> | null;
  customer_note: string | null;
  created_at: string;
  updated_at: string | null;
  order_items?: OrderItem[];
}

export interface WishlistItem {
  id: string;
  user_id: string;
  product_id: string;
  created_at: string;
  product?: Product;
}

export interface Coupon {
  id: string;
  code: string;
  type: 'percent' | 'fixed';
  value: number;
  min_order: number | null;
  active: boolean | null;
  expires_at: string | null;
  created_at: string;
}

export interface CartItem {
  product: Product;
  size: string;
  color: string;
  quantity: number;
}

// ============================================================
// CMS & Company Information Types
// ============================================================

export interface CmsPage {
  id: string;
  slug: string;
  title: string;
  page_type: string;
  hero_title: string | null;
  hero_subtitle: string | null;
  hero_image_url: string | null;
  meta_description: string | null;
  status: string;
  sort_order: number;
  created_at: string;
  updated_at: string;
  cms_sections?: CmsSection[];
}

export interface CmsSection {
  id: string;
  page_id: string;
  section_key: string;
  title: string | null;
  subtitle: string | null;
  body: string | null;
  image_url: string | null;
  icon: string | null;
  sort_order: number;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

export interface FaqCategory {
  id: string;
  name: string;
  slug: string;
  icon: string | null;
  sort_order: number;
  created_at: string;
}

export interface Faq {
  id: string;
  category_id: string | null;
  question: string;
  answer: string;
  sort_order: number;
  is_active: boolean;
  created_at: string;
  updated_at: string;
  faq_categories?: FaqCategory | null;
}

export interface CompanyStat {
  id: string;
  stat_key: string;
  label: string;
  value: number;
  suffix: string | null;
  icon: string | null;
  sort_order: number;
  is_active: boolean;
  updated_at: string;
}

export interface TrustBadge {
  id: string;
  title: string;
  description: string | null;
  icon: string;
  sort_order: number;
  is_active: boolean;
  created_at: string;
}

export interface SiteSettings {
  id: string;
  logo_url: string | null;
  logo_dark_url: string | null;
  logo_light_url: string | null;
  logo_email_url: string | null;
  logo_mobile_url: string | null;
  logo_loading_url: string | null;
  favicon_url: string | null;
  business_name: string;
  business_description: string | null;
  founder: string | null;
  ceo: string | null;
  contact_email: string;
  contact_phone: string | null;
  whatsapp_number: string | null;
  address_line1: string | null;
  address_line2: string | null;
  address_city: string | null;
  address_state: string | null;
  address_postal_code: string | null;
  address_country: string;
  map_embed_url: string | null;
  map_lat: number | null;
  map_lng: number | null;
  business_hours: string;
  instagram_url: string | null;
  twitter_url: string | null;
  facebook_url: string | null;
  linkedin_url: string | null;
  tiktok_url: string | null;
  youtube_url: string | null;
  newsletter_title: string;
  newsletter_subtitle: string;
  footer_copyright: string | null;
  updated_at: string;
}

export interface CeoAward {
  title: string;
  year: string;
  description?: string;
}

export interface CeoInterview {
  title: string;
  outlet: string;
  date: string;
  url?: string;
}

export interface CeoPublication {
  title: string;
  publisher: string;
  date: string;
  url?: string;
}

export interface CeoProfile {
  id: string;
  full_name: string;
  position: string;
  photo_url: string | null;
  biography: string | null;
  education: string | null;
  experience: string | null;
  professional_journey: string | null;
  message: string | null;
  vision: string | null;
  signature_url: string | null;
  linkedin_url: string | null;
  twitter_url: string | null;
  instagram_url: string | null;
  awards: CeoAward[];
  interviews: CeoInterview[];
  publications: CeoPublication[];
  is_active: boolean;
  updated_at: string;
}

export interface StoreLocation {
  id: string;
  name: string;
  address_line1: string;
  address_line2: string | null;
  city: string;
  state: string;
  postal_code: string | null;
  country: string;
  phone: string | null;
  email: string | null;
  hours: string;
  map_lat: number | null;
  map_lng: number | null;
  map_embed_url: string | null;
  is_active: boolean;
  sort_order: number;
  created_at: string;
}

export interface Certificate {
  id: string;
  title: string;
  type: string;
  description: string | null;
  file_url: string | null;
  thumbnail_url: string | null;
  issuing_authority: string | null;
  date_issued: string | null;
  expiry_date: string | null;
  is_active: boolean;
  sort_order: number;
  created_at: string;
}

export interface MediaItem {
  id: string;
  title: string;
  type: string;
  excerpt: string | null;
  body: string | null;
  image_url: string | null;
  external_url: string | null;
  outlet: string | null;
  published_date: string | null;
  is_active: boolean;
  sort_order: number;
  created_at: string;
}

export interface CareerPosting {
  id: string;
  title: string;
  department: string | null;
  location: string | null;
  type: string;
  description: string | null;
  requirements: string | null;
  benefits: string | null;
  salary_range: string | null;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

export interface CareerApplication {
  id: string;
  posting_id: string | null;
  full_name: string;
  email: string;
  phone: string | null;
  cover_letter: string | null;
  resume_url: string | null;
  portfolio_url: string | null;
  status: string;
  created_at: string;
}

export interface SupportTicket {
  id: string;
  user_id: string;
  ticket_number: string;
  subject: string;
  category: string;
  priority: string;
  status: string;
  assigned_to: string | null;
  description: string;
  order_number: string | null;
  product_name: string | null;
  created_at: string;
  updated_at: string;
  ticket_replies?: TicketReply[];
  ticket_attachments?: TicketAttachment[];
  profiles?: { full_name: string | null; email: string | null } | null;
}

export interface TicketReply {
  id: string;
  ticket_id: string;
  user_id: string;
  message: string;
  is_staff_reply: boolean;
  created_at: string;
  profiles?: { full_name: string | null } | null;
}

export interface TicketAttachment {
  id: string;
  ticket_id: string | null;
  reply_id: string | null;
  file_url: string;
  file_name: string;
  file_type: string | null;
  file_size: number | null;
  created_at: string;
}

export interface ContactMessage {
  id: string;
  name: string;
  email: string;
  phone: string | null;
  subject: string;
  message: string;
  status: string;
  created_at: string;
}
