/*
# Add CMS, Support, Company Information, and Branding Tables

## Overview
This migration adds the complete content management, customer support, company
information, and branding infrastructure for Fashion Avenue Style. All tables
are designed to be editable from the Admin Dashboard without touching code.

## New Tables

### Content & CMS
- `cms_pages` — Stores editable page content (About, Brand Story, Terms, Privacy, etc.)
  with sections for flexible content blocks, draft/publish workflow.
- `cms_sections` — Individual editable content sections within pages.
- `faq_categories` — Categories for FAQ entries.
- `faqs` — Question/answer pairs, searchable, categorized, admin-editable.
- `company_stats` — Animated counter values (happy customers, orders, etc.).
- `trust_badges` — Trust badges displayed throughout the site.
- `site_settings` — Single-row table for global settings (logos, contact, social, etc.).
- `store_locations` — Physical store branches with map coordinates.
- `certificates` — Official documents (CAC, tax, ISO, etc.) with file uploads.
- `media_items` — Press releases, interviews, news, awards, gallery images.
- `career_postings` — Open job positions with descriptions and requirements.
- `career_applications` — Submitted job applications.

### Support / Customer Care
- `support_tickets` — Customer support tickets with status tracking.
- `ticket_replies` — Replies on support tickets (from customer or staff).
- `ticket_attachments` — Image uploads attached to tickets or replies.

### Founder / CEO
- `ceo_profile` — Single-row table for founder/CEO information, all editable.

### Contact
- `contact_messages` — Messages submitted via the Contact Us form.

## Security (RLS)
- All CMS content tables: public SELECT (anon + authenticated) for published content,
  admin-only writes.
- Support tickets: customers see/reply to their own; admins see all and can reply/
  change status/assign.
- Career applications: insert by anyone, read by admin only.
- Store locations, certificates, media, trust badges, stats, FAQs: public read,
  admin write.
- Site settings and CEO profile: public read, admin write.
- Contact messages: public insert, admin read/update/delete.
*/

-- ============================================================
-- CMS PAGES (editable page content)
-- ============================================================
CREATE TABLE IF NOT EXISTS cms_pages (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  slug text UNIQUE NOT NULL,
  title text NOT NULL,
  page_type text NOT NULL DEFAULT 'standard',
  hero_title text,
  hero_subtitle text,
  hero_image_url text,
  meta_description text,
  status text NOT NULL DEFAULT 'published',
  sort_order int NOT NULL DEFAULT 0,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE cms_pages ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "public_read_cms_pages" ON cms_pages;
CREATE POLICY "public_read_cms_pages" ON cms_pages FOR SELECT
  TO anon, authenticated USING (status = 'published');

DROP POLICY IF EXISTS "admin_read_all_cms_pages" ON cms_pages;
CREATE POLICY "admin_read_all_cms_pages" ON cms_pages FOR SELECT
  TO authenticated USING (is_admin());

DROP POLICY IF EXISTS "admin_insert_cms_pages" ON cms_pages;
CREATE POLICY "admin_insert_cms_pages" ON cms_pages FOR INSERT
  TO authenticated WITH CHECK (is_admin());

DROP POLICY IF EXISTS "admin_update_cms_pages" ON cms_pages;
CREATE POLICY "admin_update_cms_pages" ON cms_pages FOR UPDATE
  TO authenticated USING (is_admin()) WITH CHECK (is_admin());

DROP POLICY IF EXISTS "admin_delete_cms_pages" ON cms_pages;
CREATE POLICY "admin_delete_cms_pages" ON cms_pages FOR DELETE
  TO authenticated USING (is_admin());

-- ============================================================
-- CMS SECTIONS (individual content blocks within pages)
-- ============================================================
CREATE TABLE IF NOT EXISTS cms_sections (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  page_id uuid NOT NULL REFERENCES cms_pages(id) ON DELETE CASCADE,
  section_key text NOT NULL,
  title text,
  subtitle text,
  body text,
  image_url text,
  icon text,
  sort_order int NOT NULL DEFAULT 0,
  is_active boolean NOT NULL DEFAULT true,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now(),
  UNIQUE(page_id, section_key)
);

ALTER TABLE cms_sections ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "public_read_cms_sections" ON cms_sections;
CREATE POLICY "public_read_cms_sections" ON cms_sections FOR SELECT
  TO anon, authenticated USING (
    is_active = true
    AND EXISTS (
      SELECT 1 FROM cms_pages
      WHERE cms_pages.id = cms_sections.page_id
      AND cms_pages.status = 'published'
    )
  );

DROP POLICY IF EXISTS "admin_read_all_cms_sections" ON cms_sections;
CREATE POLICY "admin_read_all_cms_sections" ON cms_sections FOR SELECT
  TO authenticated USING (is_admin());

DROP POLICY IF EXISTS "admin_insert_cms_sections" ON cms_sections;
CREATE POLICY "admin_insert_cms_sections" ON cms_sections FOR INSERT
  TO authenticated WITH CHECK (is_admin());

DROP POLICY IF EXISTS "admin_update_cms_sections" ON cms_sections;
CREATE POLICY "admin_update_cms_sections" ON cms_sections FOR UPDATE
  TO authenticated USING (is_admin()) WITH CHECK (is_admin());

DROP POLICY IF EXISTS "admin_delete_cms_sections" ON cms_sections;
CREATE POLICY "admin_delete_cms_sections" ON cms_sections FOR DELETE
  TO authenticated USING (is_admin());

-- ============================================================
-- FAQ CATEGORIES
-- ============================================================
CREATE TABLE IF NOT EXISTS faq_categories (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  slug text UNIQUE NOT NULL,
  icon text,
  sort_order int NOT NULL DEFAULT 0,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE faq_categories ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "public_read_faq_categories" ON faq_categories;
CREATE POLICY "public_read_faq_categories" ON faq_categories FOR SELECT
  TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "admin_insert_faq_categories" ON faq_categories;
CREATE POLICY "admin_insert_faq_categories" ON faq_categories FOR INSERT
  TO authenticated WITH CHECK (is_admin());

DROP POLICY IF EXISTS "admin_update_faq_categories" ON faq_categories;
CREATE POLICY "admin_update_faq_categories" ON faq_categories FOR UPDATE
  TO authenticated USING (is_admin()) WITH CHECK (is_admin());

DROP POLICY IF EXISTS "admin_delete_faq_categories" ON faq_categories;
CREATE POLICY "admin_delete_faq_categories" ON faq_categories FOR DELETE
  TO authenticated USING (is_admin());

-- ============================================================
-- FAQS
-- ============================================================
CREATE TABLE IF NOT EXISTS faqs (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  category_id uuid REFERENCES faq_categories(id) ON DELETE SET NULL,
  question text NOT NULL,
  answer text NOT NULL,
  sort_order int NOT NULL DEFAULT 0,
  is_active boolean NOT NULL DEFAULT true,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE faqs ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "public_read_faqs" ON faqs;
CREATE POLICY "public_read_faqs" ON faqs FOR SELECT
  TO anon, authenticated USING (is_active = true);

DROP POLICY IF EXISTS "admin_read_all_faqs" ON faqs;
CREATE POLICY "admin_read_all_faqs" ON faqs FOR SELECT
  TO authenticated USING (is_admin());

DROP POLICY IF EXISTS "admin_insert_faqs" ON faqs;
CREATE POLICY "admin_insert_faqs" ON faqs FOR INSERT
  TO authenticated WITH CHECK (is_admin());

DROP POLICY IF EXISTS "admin_update_faqs" ON faqs;
CREATE POLICY "admin_update_faqs" ON faqs FOR UPDATE
  TO authenticated USING (is_admin()) WITH CHECK (is_admin());

DROP POLICY IF EXISTS "admin_delete_faqs" ON faqs;
CREATE POLICY "admin_delete_faqs" ON faqs FOR DELETE
  TO authenticated USING (is_admin());

-- ============================================================
-- COMPANY STATS (animated counters)
-- ============================================================
CREATE TABLE IF NOT EXISTS company_stats (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  stat_key text UNIQUE NOT NULL,
  label text NOT NULL,
  value numeric NOT NULL DEFAULT 0,
  suffix text,
  icon text,
  sort_order int NOT NULL DEFAULT 0,
  is_active boolean NOT NULL DEFAULT true,
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE company_stats ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "public_read_company_stats" ON company_stats;
CREATE POLICY "public_read_company_stats" ON company_stats FOR SELECT
  TO anon, authenticated USING (is_active = true);

DROP POLICY IF EXISTS "admin_insert_company_stats" ON company_stats;
CREATE POLICY "admin_insert_company_stats" ON company_stats FOR INSERT
  TO authenticated WITH CHECK (is_admin());

DROP POLICY IF EXISTS "admin_update_company_stats" ON company_stats;
CREATE POLICY "admin_update_company_stats" ON company_stats FOR UPDATE
  TO authenticated USING (is_admin()) WITH CHECK (is_admin());

DROP POLICY IF EXISTS "admin_delete_company_stats" ON company_stats;
CREATE POLICY "admin_delete_company_stats" ON company_stats FOR DELETE
  TO authenticated USING (is_admin());

-- ============================================================
-- TRUST BADGES
-- ============================================================
CREATE TABLE IF NOT EXISTS trust_badges (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  description text,
  icon text NOT NULL DEFAULT 'ShieldCheck',
  sort_order int NOT NULL DEFAULT 0,
  is_active boolean NOT NULL DEFAULT true,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE trust_badges ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "public_read_trust_badges" ON trust_badges;
CREATE POLICY "public_read_trust_badges" ON trust_badges FOR SELECT
  TO anon, authenticated USING (is_active = true);

DROP POLICY IF EXISTS "admin_insert_trust_badges" ON trust_badges;
CREATE POLICY "admin_insert_trust_badges" ON trust_badges FOR INSERT
  TO authenticated WITH CHECK (is_admin());

DROP POLICY IF EXISTS "admin_update_trust_badges" ON trust_badges;
CREATE POLICY "admin_update_trust_badges" ON trust_badges FOR UPDATE
  TO authenticated USING (is_admin()) WITH CHECK (is_admin());

DROP POLICY IF EXISTS "admin_delete_trust_badges" ON trust_badges;
CREATE POLICY "admin_delete_trust_badges" ON trust_badges FOR DELETE
  TO authenticated USING (is_admin());

-- ============================================================
-- SITE SETTINGS (single-row global config)
-- ============================================================
CREATE TABLE IF NOT EXISTS site_settings (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  logo_url text,
  logo_dark_url text,
  logo_light_url text,
  logo_email_url text,
  logo_mobile_url text,
  logo_loading_url text,
  favicon_url text,
  business_name text NOT NULL DEFAULT 'Fashion Avenue Style',
  business_description text,
  founder text,
  ceo text,
  contact_email text NOT NULL DEFAULT 'favenue37@gmail.com',
  contact_phone text,
  whatsapp_number text,
  address_line1 text,
  address_line2 text,
  address_city text,
  address_state text,
  address_postal_code text,
  address_country text NOT NULL DEFAULT 'Nigeria',
  map_embed_url text,
  map_lat numeric,
  map_lng numeric,
  business_hours text NOT NULL DEFAULT 'Open 24 Hours',
  instagram_url text,
  twitter_url text,
  facebook_url text,
  linkedin_url text,
  tiktok_url text,
  youtube_url text,
  newsletter_title text NOT NULL DEFAULT 'Join the Avenue',
  newsletter_subtitle text NOT NULL DEFAULT 'Subscribe for exclusive offers, new arrivals, and fashion insights.',
  footer_copyright text,
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE site_settings ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "public_read_site_settings" ON site_settings;
CREATE POLICY "public_read_site_settings" ON site_settings FOR SELECT
  TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "admin_update_site_settings" ON site_settings;
CREATE POLICY "admin_update_site_settings" ON site_settings FOR UPDATE
  TO authenticated USING (is_admin()) WITH CHECK (is_admin());

DROP POLICY IF EXISTS "admin_insert_site_settings" ON site_settings;
CREATE POLICY "admin_insert_site_settings" ON site_settings FOR INSERT
  TO authenticated WITH CHECK (is_admin());

-- ============================================================
-- CEO PROFILE (single-row)
-- ============================================================
CREATE TABLE IF NOT EXISTS ceo_profile (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  full_name text NOT NULL,
  position text NOT NULL DEFAULT 'Founder & CEO',
  photo_url text,
  biography text,
  education text,
  experience text,
  professional_journey text,
  message text,
  vision text,
  signature_url text,
  linkedin_url text,
  twitter_url text,
  instagram_url text,
  awards jsonb NOT NULL DEFAULT '[]'::jsonb,
  interviews jsonb NOT NULL DEFAULT '[]'::jsonb,
  publications jsonb NOT NULL DEFAULT '[]'::jsonb,
  is_active boolean NOT NULL DEFAULT true,
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE ceo_profile ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "public_read_ceo_profile" ON ceo_profile;
CREATE POLICY "public_read_ceo_profile" ON ceo_profile FOR SELECT
  TO anon, authenticated USING (is_active = true);

DROP POLICY IF EXISTS "admin_read_all_ceo_profile" ON ceo_profile;
CREATE POLICY "admin_read_all_ceo_profile" ON ceo_profile FOR SELECT
  TO authenticated USING (is_admin());

DROP POLICY IF EXISTS "admin_insert_ceo_profile" ON ceo_profile;
CREATE POLICY "admin_insert_ceo_profile" ON ceo_profile FOR INSERT
  TO authenticated WITH CHECK (is_admin());

DROP POLICY IF EXISTS "admin_update_ceo_profile" ON ceo_profile;
CREATE POLICY "admin_update_ceo_profile" ON ceo_profile FOR UPDATE
  TO authenticated USING (is_admin()) WITH CHECK (is_admin());

DROP POLICY IF EXISTS "admin_delete_ceo_profile" ON ceo_profile;
CREATE POLICY "admin_delete_ceo_profile" ON ceo_profile FOR DELETE
  TO authenticated USING (is_admin());

-- ============================================================
-- STORE LOCATIONS
-- ============================================================
CREATE TABLE IF NOT EXISTS store_locations (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  address_line1 text NOT NULL,
  address_line2 text,
  city text NOT NULL,
  state text NOT NULL,
  postal_code text,
  country text NOT NULL DEFAULT 'Nigeria',
  phone text,
  email text,
  hours text NOT NULL DEFAULT 'Open 24 Hours',
  map_lat numeric,
  map_lng numeric,
  map_embed_url text,
  is_active boolean NOT NULL DEFAULT true,
  sort_order int NOT NULL DEFAULT 0,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE store_locations ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "public_read_store_locations" ON store_locations;
CREATE POLICY "public_read_store_locations" ON store_locations FOR SELECT
  TO anon, authenticated USING (is_active = true);

DROP POLICY IF EXISTS "admin_insert_store_locations" ON store_locations;
CREATE POLICY "admin_insert_store_locations" ON store_locations FOR INSERT
  TO authenticated WITH CHECK (is_admin());

DROP POLICY IF EXISTS "admin_update_store_locations" ON store_locations;
CREATE POLICY "admin_update_store_locations" ON store_locations FOR UPDATE
  TO authenticated USING (is_admin()) WITH CHECK (is_admin());

DROP POLICY IF EXISTS "admin_delete_store_locations" ON store_locations;
CREATE POLICY "admin_delete_store_locations" ON store_locations FOR DELETE
  TO authenticated USING (is_admin());

-- ============================================================
-- CERTIFICATES & LICENSES
-- ============================================================
CREATE TABLE IF NOT EXISTS certificates (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  type text NOT NULL DEFAULT 'other',
  description text,
  file_url text,
  thumbnail_url text,
  issuing_authority text,
  date_issued date,
  expiry_date date,
  is_active boolean NOT NULL DEFAULT true,
  sort_order int NOT NULL DEFAULT 0,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE certificates ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "public_read_certificates" ON certificates;
CREATE POLICY "public_read_certificates" ON certificates FOR SELECT
  TO anon, authenticated USING (is_active = true);

DROP POLICY IF EXISTS "admin_insert_certificates" ON certificates;
CREATE POLICY "admin_insert_certificates" ON certificates FOR INSERT
  TO authenticated WITH CHECK (is_admin());

DROP POLICY IF EXISTS "admin_update_certificates" ON certificates;
CREATE POLICY "admin_update_certificates" ON certificates FOR UPDATE
  TO authenticated USING (is_admin()) WITH CHECK (is_admin());

DROP POLICY IF EXISTS "admin_delete_certificates" ON certificates;
CREATE POLICY "admin_delete_certificates" ON certificates FOR DELETE
  TO authenticated USING (is_admin());

-- ============================================================
-- MEDIA & PRESS
-- ============================================================
CREATE TABLE IF NOT EXISTS media_items (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  type text NOT NULL DEFAULT 'news',
  excerpt text,
  body text,
  image_url text,
  external_url text,
  outlet text,
  published_date date,
  is_active boolean NOT NULL DEFAULT true,
  sort_order int NOT NULL DEFAULT 0,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE media_items ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "public_read_media_items" ON media_items;
CREATE POLICY "public_read_media_items" ON media_items FOR SELECT
  TO anon, authenticated USING (is_active = true);

DROP POLICY IF EXISTS "admin_insert_media_items" ON media_items;
CREATE POLICY "admin_insert_media_items" ON media_items FOR INSERT
  TO authenticated WITH CHECK (is_admin());

DROP POLICY IF EXISTS "admin_update_media_items" ON media_items;
CREATE POLICY "admin_update_media_items" ON media_items FOR UPDATE
  TO authenticated USING (is_admin()) WITH CHECK (is_admin());

DROP POLICY IF EXISTS "admin_delete_media_items" ON media_items;
CREATE POLICY "admin_delete_media_items" ON media_items FOR DELETE
  TO authenticated USING (is_admin());

-- ============================================================
-- CAREERS — POSTINGS
-- ============================================================
CREATE TABLE IF NOT EXISTS career_postings (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  department text,
  location text,
  type text NOT NULL DEFAULT 'full-time',
  description text,
  requirements text,
  benefits text,
  salary_range text,
  is_active boolean NOT NULL DEFAULT true,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE career_postings ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "public_read_career_postings" ON career_postings;
CREATE POLICY "public_read_career_postings" ON career_postings FOR SELECT
  TO anon, authenticated USING (is_active = true);

DROP POLICY IF EXISTS "admin_read_all_career_postings" ON career_postings;
CREATE POLICY "admin_read_all_career_postings" ON career_postings FOR SELECT
  TO authenticated USING (is_admin());

DROP POLICY IF EXISTS "admin_insert_career_postings" ON career_postings;
CREATE POLICY "admin_insert_career_postings" ON career_postings FOR INSERT
  TO authenticated WITH CHECK (is_admin());

DROP POLICY IF EXISTS "admin_update_career_postings" ON career_postings;
CREATE POLICY "admin_update_career_postings" ON career_postings FOR UPDATE
  TO authenticated USING (is_admin()) WITH CHECK (is_admin());

DROP POLICY IF EXISTS "admin_delete_career_postings" ON career_postings;
CREATE POLICY "admin_delete_career_postings" ON career_postings FOR DELETE
  TO authenticated USING (is_admin());

-- ============================================================
-- CAREERS — APPLICATIONS
-- ============================================================
CREATE TABLE IF NOT EXISTS career_applications (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  posting_id uuid REFERENCES career_postings(id) ON DELETE SET NULL,
  full_name text NOT NULL,
  email text NOT NULL,
  phone text,
  cover_letter text,
  resume_url text,
  portfolio_url text,
  status text NOT NULL DEFAULT 'submitted',
  created_at timestamptz DEFAULT now()
);

ALTER TABLE career_applications ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "insert_career_applications" ON career_applications;
CREATE POLICY "insert_career_applications" ON career_applications FOR INSERT
  TO anon, authenticated WITH CHECK (true);

DROP POLICY IF EXISTS "admin_read_career_applications" ON career_applications;
CREATE POLICY "admin_read_career_applications" ON career_applications FOR SELECT
  TO authenticated USING (is_admin());

DROP POLICY IF EXISTS "admin_update_career_applications" ON career_applications;
CREATE POLICY "admin_update_career_applications" ON career_applications FOR UPDATE
  TO authenticated USING (is_admin()) WITH CHECK (is_admin());

DROP POLICY IF EXISTS "admin_delete_career_applications" ON career_applications;
CREATE POLICY "admin_delete_career_applications" ON career_applications FOR DELETE
  TO authenticated USING (is_admin());

-- ============================================================
-- SUPPORT TICKETS
-- ============================================================
CREATE TABLE IF NOT EXISTS support_tickets (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL DEFAULT auth.uid() REFERENCES auth.users(id) ON DELETE CASCADE,
  ticket_number text UNIQUE NOT NULL,
  subject text NOT NULL,
  category text NOT NULL DEFAULT 'general',
  priority text NOT NULL DEFAULT 'normal',
  status text NOT NULL DEFAULT 'open',
  assigned_to uuid REFERENCES auth.users(id) ON DELETE SET NULL,
  description text NOT NULL,
  order_number text,
  product_name text,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE support_tickets ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "select_own_or_admin_support_tickets" ON support_tickets;
CREATE POLICY "select_own_or_admin_support_tickets" ON support_tickets FOR SELECT
  TO authenticated USING (auth.uid() = user_id OR is_admin());

DROP POLICY IF EXISTS "insert_own_support_tickets" ON support_tickets;
CREATE POLICY "insert_own_support_tickets" ON support_tickets FOR INSERT
  TO authenticated WITH CHECK (auth.uid() = user_id);

DROP POLICY IF EXISTS "update_own_support_tickets" ON support_tickets;
CREATE POLICY "update_own_support_tickets" ON support_tickets FOR UPDATE
  TO authenticated USING (auth.uid() = user_id) WITH CHECK (auth.uid() = user_id);

DROP POLICY IF EXISTS "admin_update_support_tickets" ON support_tickets;
CREATE POLICY "admin_update_support_tickets" ON support_tickets FOR UPDATE
  TO authenticated USING (is_admin()) WITH CHECK (is_admin());

DROP POLICY IF EXISTS "admin_delete_support_tickets" ON support_tickets;
CREATE POLICY "admin_delete_support_tickets" ON support_tickets FOR DELETE
  TO authenticated USING (is_admin());

-- ============================================================
-- TICKET REPLIES
-- ============================================================
CREATE TABLE IF NOT EXISTS ticket_replies (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  ticket_id uuid NOT NULL REFERENCES support_tickets(id) ON DELETE CASCADE,
  user_id uuid NOT NULL DEFAULT auth.uid() REFERENCES auth.users(id) ON DELETE CASCADE,
  message text NOT NULL,
  is_staff_reply boolean NOT NULL DEFAULT false,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE ticket_replies ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "select_own_or_admin_ticket_replies" ON ticket_replies;
CREATE POLICY "select_own_or_admin_ticket_replies" ON ticket_replies FOR SELECT
  TO authenticated USING (
    EXISTS (
      SELECT 1 FROM support_tickets
      WHERE support_tickets.id = ticket_replies.ticket_id
      AND (support_tickets.user_id = auth.uid() OR is_admin())
    )
  );

DROP POLICY IF EXISTS "insert_own_ticket_replies" ON ticket_replies;
CREATE POLICY "insert_own_ticket_replies" ON ticket_replies FOR INSERT
  TO authenticated WITH CHECK (
    EXISTS (
      SELECT 1 FROM support_tickets
      WHERE support_tickets.id = ticket_id
      AND (support_tickets.user_id = auth.uid() OR is_admin())
    )
  );

DROP POLICY IF EXISTS "admin_update_ticket_replies" ON ticket_replies;
CREATE POLICY "admin_update_ticket_replies" ON ticket_replies FOR UPDATE
  TO authenticated USING (is_admin()) WITH CHECK (is_admin());

DROP POLICY IF EXISTS "admin_delete_ticket_replies" ON ticket_replies;
CREATE POLICY "admin_delete_ticket_replies" ON ticket_replies FOR DELETE
  TO authenticated USING (is_admin());

-- ============================================================
-- TICKET ATTACHMENTS
-- ============================================================
CREATE TABLE IF NOT EXISTS ticket_attachments (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  ticket_id uuid REFERENCES support_tickets(id) ON DELETE CASCADE,
  reply_id uuid REFERENCES ticket_replies(id) ON DELETE CASCADE,
  file_url text NOT NULL,
  file_name text NOT NULL,
  file_type text,
  file_size bigint,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE ticket_attachments ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "select_own_or_admin_ticket_attachments" ON ticket_attachments;
CREATE POLICY "select_own_or_admin_ticket_attachments" ON ticket_attachments FOR SELECT
  TO authenticated USING (
    EXISTS (
      SELECT 1 FROM support_tickets
      WHERE support_tickets.id = ticket_attachments.ticket_id
      AND (support_tickets.user_id = auth.uid() OR is_admin())
    )
  );

DROP POLICY IF EXISTS "insert_own_ticket_attachments" ON ticket_attachments;
CREATE POLICY "insert_own_ticket_attachments" ON ticket_attachments FOR INSERT
  TO authenticated WITH CHECK (
    EXISTS (
      SELECT 1 FROM support_tickets
      WHERE support_tickets.id = ticket_id
      AND (support_tickets.user_id = auth.uid() OR is_admin())
    )
  );

DROP POLICY IF EXISTS "admin_delete_ticket_attachments" ON ticket_attachments;
CREATE POLICY "admin_delete_ticket_attachments" ON ticket_attachments FOR DELETE
  TO authenticated USING (is_admin());

-- ============================================================
-- CONTACT MESSAGES
-- ============================================================
CREATE TABLE IF NOT EXISTS contact_messages (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  email text NOT NULL,
  phone text,
  subject text NOT NULL DEFAULT 'General Enquiry',
  message text NOT NULL,
  status text NOT NULL DEFAULT 'new',
  created_at timestamptz DEFAULT now()
);

ALTER TABLE contact_messages ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "insert_contact_messages" ON contact_messages;
CREATE POLICY "insert_contact_messages" ON contact_messages FOR INSERT
  TO anon, authenticated WITH CHECK (true);

DROP POLICY IF EXISTS "admin_read_contact_messages" ON contact_messages;
CREATE POLICY "admin_read_contact_messages" ON contact_messages FOR SELECT
  TO authenticated USING (is_admin());

DROP POLICY IF EXISTS "admin_update_contact_messages" ON contact_messages;
CREATE POLICY "admin_update_contact_messages" ON contact_messages FOR UPDATE
  TO authenticated USING (is_admin()) WITH CHECK (is_admin());

DROP POLICY IF EXISTS "admin_delete_contact_messages" ON contact_messages;
CREATE POLICY "admin_delete_contact_messages" ON contact_messages FOR DELETE
  TO authenticated USING (is_admin());

-- ============================================================
-- INDEXES
-- ============================================================
CREATE INDEX IF NOT EXISTS idx_cms_sections_page_id ON cms_sections(page_id);
CREATE INDEX IF NOT EXISTS idx_faqs_category_id ON faqs(category_id);
CREATE INDEX IF NOT EXISTS idx_support_tickets_user_id ON support_tickets(user_id);
CREATE INDEX IF NOT EXISTS idx_support_tickets_status ON support_tickets(status);
CREATE INDEX IF NOT EXISTS idx_ticket_replies_ticket_id ON ticket_replies(ticket_id);
CREATE INDEX IF NOT EXISTS idx_ticket_attachments_ticket_id ON ticket_attachments(ticket_id);
CREATE INDEX IF NOT EXISTS idx_media_items_type ON media_items(type);
CREATE INDEX IF NOT EXISTS idx_career_postings_active ON career_postings(is_active);
CREATE INDEX IF NOT EXISTS idx_contact_messages_status ON contact_messages(status);
