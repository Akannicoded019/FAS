/*
# Seed Default Content for CMS, FAQs, Stats, Settings, Store, Trust Badges, CEO

## Overview
Populates all newly created tables with production-ready default content so the
site is fully functional immediately. All content is editable from the Admin
Dashboard.

## Tables Seeded
- site_settings (single row)
- ceo_profile (single row with placeholder)
- company_stats (5 animated counters)
- trust_badges (7 badges)
- faq_categories (10 categories)
- faqs (30 questions across categories)
- store_locations (1 default Lagos store)
- cms_pages + cms_sections (About, Brand Story, Privacy, Terms, Shipping, Returns, Cookie, Authenticity, Size Guide, Careers info, Media info)
- career_postings (3 sample positions)
- certificates (3 placeholder entries)
- media_items (3 placeholder entries)
*/

-- ============================================================
-- SITE SETTINGS (single row)
-- ============================================================
INSERT INTO site_settings (
  business_name, business_description, founder, ceo,
  contact_email, contact_phone, whatsapp_number,
  address_line1, address_line2, address_city, address_state, address_postal_code, address_country,
  map_embed_url, map_lat, map_lng,
  business_hours,
  instagram_url, twitter_url, facebook_url, linkedin_url, tiktok_url, youtube_url,
  newsletter_title, newsletter_subtitle, footer_copyright
) VALUES (
  'Fashion Avenue Style',
  'Premium fashion retailer offering curated collections of authentic designer clothing, footwear, and accessories. Based in Lagos, Nigeria, serving customers worldwide.',
  '', '',
  'favenue37@gmail.com',
  '+234 803 000 0000',
  '+234 803 000 0000',
  'Emab Shopping Plaza',
  '22/23 Nnamdi Azikiwe Street, Mandilas Market, Lagos Island',
  'Lagos',
  'Lagos',
  '102273',
  'Nigeria',
  'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d31711.05!2d3.389!3d6.454!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNsKwMjcnMTQuNCJOIDPCsDIzJzIwLjQiRQ!5e0!3m2!1sen!2sng!4v1700000000000',
  6.454, 3.389,
  'Open Now - 24 Hours',
  'https://instagram.com/fashionavenuestyle',
  'https://twitter.com/fashionavenue',
  'https://facebook.com/fashionavenuestyle',
  'https://linkedin.com/company/fashion-avenue-style',
  'https://tiktok.com/@fashionavenue',
  'https://youtube.com/@fashionavenue',
  'Join the Avenue',
  'Subscribe for exclusive offers, new arrivals, and fashion insights straight to your inbox.',
  'All rights reserved.'
)
ON CONFLICT DO NOTHING;

-- ============================================================
-- CEO PROFILE (single row placeholder)
-- ============================================================
INSERT INTO ceo_profile (
  full_name, position, photo_url, biography, education, experience,
  professional_journey, message, vision, signature_url,
  linkedin_url, twitter_url, instagram_url,
  awards, interviews, publications
) VALUES (
  'To Be Announced',
  'Founder & CEO',
  NULL,
  'The founder and CEO of Fashion Avenue Style will be profiled here. This section is editable from the Admin Dashboard.',
  '', '', '', '', '', NULL,
  '', '', '',
  '[]'::jsonb, '[]'::jsonb, '[]'::jsonb
)
ON CONFLICT DO NOTHING;

-- ============================================================
-- COMPANY STATS (animated counters)
-- ============================================================
INSERT INTO company_stats (stat_key, label, value, suffix, icon, sort_order) VALUES
  ('happy_customers', 'Happy Customers', 15000, '+', 'Users', 1),
  ('orders_delivered', 'Orders Delivered', 25000, '+', 'Package', 2),
  ('products_sold', 'Products Sold', 80000, '+', 'ShoppingBag', 3),
  ('years_service', 'Years of Service', 5, '', 'Calendar', 4),
  ('satisfaction', 'Customer Satisfaction', 98, '%', 'Smile', 5)
ON CONFLICT (stat_key) DO NOTHING;

-- ============================================================
-- TRUST BADGES
-- ============================================================
INSERT INTO trust_badges (title, description, icon, sort_order) VALUES
  ('Secure Payments', 'All transactions are encrypted and protected.', 'Lock', 1),
  ('Authentic Products', 'Every item is verified for authenticity.', 'BadgeCheck', 2),
  ('Fast Delivery', 'Nationwide and international shipping.', 'Truck', 3),
  ('Easy Returns', 'Hassle-free returns within 7 days.', 'RefreshCw', 4),
  ('SSL Secured', 'Your data is protected with SSL encryption.', 'ShieldCheck', 5),
  ('Customer Satisfaction', 'Rated by thousands of happy customers.', 'Heart', 6),
  ('24/7 Support', 'Round-the-clock customer service.', 'Headphones', 7)
ON CONFLICT DO NOTHING;

-- ============================================================
-- FAQ CATEGORIES
-- ============================================================
INSERT INTO faq_categories (name, slug, icon, sort_order) VALUES
  ('Orders', 'orders', 'ShoppingBag', 1),
  ('Payments', 'payments', 'CreditCard', 2),
  ('Shipping', 'shipping', 'Truck', 3),
  ('Returns', 'returns', 'RefreshCw', 4),
  ('Products', 'products', 'Tag', 5),
  ('Accounts', 'accounts', 'User', 6),
  ('Wishlist', 'wishlist', 'Heart', 7),
  ('Coupons', 'coupons', 'Ticket', 8),
  ('Security', 'security', 'ShieldCheck', 9),
  ('Customer Support', 'customer-support', 'Headphones', 10)
ON CONFLICT (slug) DO NOTHING;

-- ============================================================
-- FAQS
-- ============================================================
INSERT INTO faqs (category_id, question, answer, sort_order) VALUES
  -- Orders
  ((SELECT id FROM faq_categories WHERE slug='orders'), 'How do I track my order?', 'Once your order is shipped, you will receive a tracking number via email. You can also view your order status in the Orders section of your account dashboard.', 1),
  ((SELECT id FROM faq_categories WHERE slug='orders'), 'Can I cancel my order?', 'Orders can be cancelled within 1 hour of placement. After that, the order enters processing and cannot be cancelled. Contact support immediately if you need to cancel.', 2),
  ((SELECT id FROM faq_categories WHERE slug='orders'), 'Can I modify my order after placing it?', 'Modifications are only possible within the first 30 minutes. Please contact our support team right away and we will do our best to accommodate your request.', 3),
  ((SELECT id FROM faq_categories WHERE slug='orders'), 'What if I received the wrong item?', 'We apologize for any mix-up. Please contact our support team within 48 hours with your order number and a photo of the item received. We will arrange a replacement or refund.', 4),
  -- Payments
  ((SELECT id FROM faq_categories WHERE slug='payments'), 'What payment methods do you accept?', 'We accept all major debit and credit cards, bank transfers, and Paystack-secured online payments. Cash on delivery is available for select locations in Lagos.', 1),
  ((SELECT id FROM faq_categories WHERE slug='payments'), 'Is it safe to use my card on your website?', 'Yes. All payments are processed through Paystack, a PCI-DSS compliant payment gateway. Your card details are never stored on our servers.', 2),
  ((SELECT id FROM faq_categories WHERE slug='payments'), 'Why was my payment declined?', 'Payments may be declined due to insufficient funds, incorrect card details, or bank security checks. Try an alternative card or contact your bank for more information.', 3),
  ((SELECT id FROM faq_categories WHERE slug='payments'), 'Do you offer payment on delivery?', 'Cash on delivery is available for select areas within Lagos. Look for the COD option at checkout if your delivery address qualifies.', 4),
  -- Shipping
  ((SELECT id FROM faq_categories WHERE slug='shipping'), 'How long does delivery take?', 'Lagos deliveries arrive within 1-3 business days. Other Nigerian cities take 3-7 business days. International orders take 7-21 business days depending on destination.', 1),
  ((SELECT id FROM faq_categories WHERE slug='shipping'), 'Do you ship internationally?', 'Yes, we ship worldwide. International shipping costs are calculated at checkout based on destination and package weight.', 2),
  ((SELECT id FROM faq_categories WHERE slug='shipping'), 'What are the shipping fees?', 'Shipping within Lagos starts at N1,500. Other Nigerian states start at N2,500. International shipping rates are calculated at checkout.', 3),
  ((SELECT id FROM faq_categories WHERE slug='shipping'), 'What if my package is lost?', 'If your package is lost in transit, please contact support with your order number. We will work with the courier to locate it and arrange a replacement or full refund.', 4),
  -- Returns
  ((SELECT id FROM faq_categories WHERE slug='returns'), 'What is your return policy?', 'We accept returns within 7 days of delivery. Items must be unworn, unwashed, with all tags attached. Initiate a return from your account or contact support.', 1),
  ((SELECT id FROM faq_categories WHERE slug='returns'), 'How do I request a refund?', 'To request a refund, go to your Orders page, select the order, and click Request Refund. You can also open a support ticket under Customer Care > Refund Requests.', 2),
  ((SELECT id FROM faq_categories WHERE slug='returns'), 'Can I exchange an item for a different size?', 'Yes, exchanges for a different size or color are allowed within 7 days, subject to availability. Contact support to arrange an exchange.', 3),
  -- Products
  ((SELECT id FROM faq_categories WHERE slug='products'), 'Are your products authentic?', 'Absolutely. Every product is sourced from authorized suppliers and verified for authenticity before it reaches you. We stand behind the quality of every item.', 1),
  ((SELECT id FROM faq_categories WHERE slug='products'), 'How do I find the right size?', 'Use our Size Guide page for detailed measurements for men''s clothing, women''s clothing, shoes, and accessories. If you''re between sizes, we recommend sizing up.', 2),
  ((SELECT id FROM faq_categories WHERE slug='products'), 'Do you restock sold-out items?', 'Popular items are restocked regularly. Sign up for back-in-stock notifications by clicking the notify button on the product page.', 3),
  -- Accounts
  ((SELECT id FROM faq_categories WHERE slug='accounts'), 'How do I create an account?', 'Click Sign In at the top right, then select Create Account. Enter your name, email, and password. You will receive a confirmation email to verify your address.', 1),
  ((SELECT id FROM faq_categories WHERE slug='accounts'), 'I forgot my password. What do I do?', 'Click Sign In, then Forgot Password. Enter your email and we will send you a reset link. The link expires after 1 hour for security.', 2),
  ((SELECT id FROM faq_categories WHERE slug='accounts'), 'How do I update my profile?', 'Log in and go to Account > Profile. You can update your name, phone number, and profile photo from there.', 3),
  -- Wishlist
  ((SELECT id FROM faq_categories WHERE slug='wishlist'), 'How does the wishlist work?', 'Click the heart icon on any product to add it to your wishlist. Your wishlist is saved to your account and accessible from the navbar at any time.', 1),
  ((SELECT id FROM faq_categories WHERE slug='wishlist'), 'Can I share my wishlist?', 'Your wishlist is private to your account. You can take screenshots to share with friends, or add items to your cart to purchase.', 2),
  -- Coupons
  ((SELECT id FROM faq_categories WHERE slug='coupons'), 'How do I use a coupon code?', 'Enter your coupon code at checkout in the coupon field and click Apply. The discount will be reflected in your order total.', 1),
  ((SELECT id FROM faq_categories WHERE slug='coupons'), 'Why is my coupon not working?', 'Coupons may have minimum order requirements, expiry dates, or product restrictions. Check the terms of your coupon or contact support for help.', 2),
  ((SELECT id FROM faq_categories WHERE slug='coupons'), 'Can I use multiple coupons on one order?', 'Only one coupon can be applied per order. Choose the one that gives you the best discount.', 3),
  -- Security
  ((SELECT id FROM faq_categories WHERE slug='security'), 'Is my personal information safe?', 'Yes. We use SSL encryption to protect all data transmitted on our website. We never share your information with third parties. Read our Privacy Policy for full details.', 1),
  ((SELECT id FROM faq_categories WHERE slug='security'), 'How can I delete my account?', 'To delete your account, contact our support team. We will remove your personal data in accordance with our Privacy Policy and applicable data protection laws.', 2),
  -- Customer Support
  ((SELECT id FROM faq_categories WHERE slug='customer-support'), 'How do I contact customer support?', 'You can reach us via the Contact Us page, by email at favenue37@gmail.com, or by opening a support ticket in the Customer Care section.', 1),
  ((SELECT id FROM faq_categories WHERE slug='customer-support'), 'What are your support hours?', 'Our customer support is available 24 hours a day, 7 days a week. Response times are typically within a few hours.', 2)
ON CONFLICT DO NOTHING;

-- ============================================================
-- STORE LOCATIONS
-- ============================================================
INSERT INTO store_locations (
  name, address_line1, address_line2, city, state, postal_code, country,
  phone, email, hours, map_lat, map_lng, sort_order
) VALUES (
  'Fashion Avenue Style - Lagos Island',
  'Emab Shopping Plaza',
  '22/23 Nnamdi Azikiwe Street, Mandilas Market, Lagos Island',
  'Lagos', 'Lagos', '102273', 'Nigeria',
  '+234 803 000 0000',
  'favenue37@gmail.com',
  'Open Now - 24 Hours',
  6.454, 3.389, 1
)
ON CONFLICT DO NOTHING;

-- ============================================================
-- CMS PAGES + SECTIONS
-- ============================================================

-- ABOUT US
INSERT INTO cms_pages (slug, title, page_type, hero_title, hero_subtitle, meta_description, status, sort_order)
VALUES ('about', 'About Us', 'about', 'Our Story', 'The journey of Fashion Avenue Style', 'Learn about Fashion Avenue Style - our story, mission, vision, values, and commitment to premium fashion in Nigeria and beyond.', 'published', 1)
ON CONFLICT (slug) DO NOTHING;

INSERT INTO cms_sections (page_id, section_key, title, subtitle, body, icon, sort_order) VALUES
  ((SELECT id FROM cms_pages WHERE slug='about'), 'our_story', 'Our Story', NULL, 'Fashion Avenue Style was born from a passion for premium fashion and a vision to make world-class style accessible to every Nigerian and fashion lover worldwide. What started as a small boutique in Lagos Island has grown into a trusted online destination for authentic designer clothing, footwear, and accessories. We believe that fashion is not just about what you wear - it is about how you feel, how you express yourself, and the confidence you carry. Every product in our collection is carefully curated to meet the highest standards of quality, authenticity, and style.', 'BookOpen', 1),
  ((SELECT id FROM cms_pages WHERE slug='about'), 'our_mission', 'Our Mission', NULL, 'Our mission is to deliver authentic, premium fashion to every customer with unmatched service, competitive prices, and a seamless shopping experience. We are committed to building lasting relationships with our customers by putting their needs first in everything we do.', 'Target', 2),
  ((SELECT id FROM cms_pages WHERE slug='about'), 'our_vision', 'Our Vision', NULL, 'To be Africa''s most trusted and beloved fashion retailer, known for authenticity, innovation, and exceptional customer experiences. We envision a future where every person on the continent can access world-class fashion with confidence and ease.', 'Eye', 3),
  ((SELECT id FROM cms_pages WHERE slug='about'), 'our_values', 'Our Values', NULL, 'Authenticity: Every product is genuine and verified. Customer First: Our customers are at the heart of every decision. Quality: We never compromise on the quality of our products or service. Integrity: We operate with honesty and transparency in all we do. Innovation: We continuously evolve to serve our customers better.', 'Heart', 4),
  ((SELECT id FROM cms_pages WHERE slug='about'), 'why_choose_us', 'Why Choose Fashion Avenue Style', NULL, 'We offer 100% authentic products sourced from authorized suppliers. Our prices are competitive without compromising quality. We provide fast, reliable delivery across Nigeria and internationally. Our 7-day return policy gives you peace of mind. Our 24/7 customer support is always here to help. We use secure, encrypted payment systems to protect your data.', 'CheckCircle', 5),
  ((SELECT id FROM cms_pages WHERE slug='about'), 'brand_philosophy', 'Brand Philosophy', NULL, 'Fashion Avenue Style believes that great fashion should be accessible, authentic, and affordable. We do not chase trends - we curate timeless pieces that make you look and feel your best. Our philosophy is simple: treat every customer the way we would want to be treated, and never compromise on quality.', 'Sparkles', 6),
  ((SELECT id FROM cms_pages WHERE slug='about'), 'company_journey', 'Company Journey', NULL, 'Founded in Lagos, Nigeria, Fashion Avenue Style began as a physical boutique in the heart of Lagos Island. As demand grew, we expanded online to serve customers across the country and around the world. Today, we are proud to be one of Nigeria''s most trusted online fashion retailers, with thousands of satisfied customers and a growing catalog of premium products.', 'TrendingUp', 7),
  ((SELECT id FROM cms_pages WHERE slug='about'), 'customer_promise', 'Customer Promise', NULL, 'We promise to deliver authentic products, honest pricing, secure shopping, and exceptional service every single time. If you are not satisfied, we will make it right. That is our commitment to you.', 'Handshake', 8)
ON CONFLICT (page_id, section_key) DO NOTHING;

-- BRAND STORY
INSERT INTO cms_pages (slug, title, page_type, hero_title, hero_subtitle, meta_description, status, sort_order)
VALUES ('brand-story', 'Our Brand', 'brand', 'The Fashion Avenue Story', 'History, inspiration, and the future of our brand', 'Discover the Fashion Avenue Style brand story - our history, fashion philosophy, sustainability efforts, community impact, and future goals.', 'published', 2)
ON CONFLICT (slug) DO NOTHING;

INSERT INTO cms_sections (page_id, section_key, title, subtitle, body, icon, sort_order) VALUES
  ((SELECT id FROM cms_pages WHERE slug='brand-story'), 'history', 'History', NULL, 'Fashion Avenue Style was established in Lagos, Nigeria, with a simple goal: bring premium, authentic fashion to the Nigerian market. Starting from a single boutique in Emab Shopping Plaza on Lagos Island, we built our reputation on trust, quality, and personal service. As our customer base grew, so did our vision - leading us to launch our online store and serve customers nationwide and internationally.', 'History', 1),
  ((SELECT id FROM cms_pages WHERE slug='brand-story'), 'inspiration', 'Inspiration', NULL, 'Our inspiration comes from the vibrant energy of Lagos, the elegance of global fashion capitals, and the individuality of every customer we serve. We are inspired by the belief that fashion is a universal language that transcends borders, cultures, and generations.', 'Lightbulb', 2),
  ((SELECT id FROM cms_pages WHERE slug='brand-story'), 'fashion_philosophy', 'Fashion Philosophy', NULL, 'We believe in curating, not cluttering. Our collections are thoughtfully selected to offer timeless pieces rather than fleeting trends. We value craftsmanship, authenticity, and versatility - fashion that works for real life, not just the runway.', 'Sparkles', 3),
  ((SELECT id FROM cms_pages WHERE slug='brand-story'), 'sustainability', 'Sustainability', NULL, 'We are committed to responsible fashion. We work with suppliers who share our values of ethical production and environmental responsibility. We are continuously working to reduce our environmental footprint through better packaging, efficient logistics, and mindful sourcing.', 'Leaf', 4),
  ((SELECT id FROM cms_pages WHERE slug='brand-story'), 'community_impact', 'Community Impact', NULL, 'Fashion Avenue Style is proud to be a Nigerian business. We create local jobs, support local artisans and suppliers where possible, and contribute to our community through initiatives that promote education, entrepreneurship, and fashion industry development in Nigeria.', 'Users', 5),
  ((SELECT id FROM cms_pages WHERE slug='brand-story'), 'customer_promise', 'Customer Promise', NULL, 'Our promise is simple: authentic products, honest prices, secure shopping, and exceptional service. We stand behind every product we sell and every interaction we have with our customers. Your trust is our most valuable asset.', 'Handshake', 6),
  ((SELECT id FROM cms_pages WHERE slug='brand-story'), 'future_goals', 'Future Goals', NULL, 'We aim to become Africa''s leading fashion retailer, expanding our product range, opening new stores across Nigeria, and building a fashion community that celebrates style, authenticity, and accessibility. We are also investing in technology to make your shopping experience even more seamless and personalized.', 'TrendingUp', 7)
ON CONFLICT (page_id, section_key) DO NOTHING;

-- PRIVACY POLICY
INSERT INTO cms_pages (slug, title, page_type, hero_title, hero_subtitle, meta_description, status, sort_order)
VALUES ('privacy-policy', 'Privacy Policy', 'legal', 'Privacy Policy', 'How we collect, use, and protect your data', 'Read the Fashion Avenue Style Privacy Policy to understand how we collect, use, and protect your personal information.', 'published', 10)
ON CONFLICT (slug) DO NOTHING;

INSERT INTO cms_sections (page_id, section_key, title, body, icon, sort_order) VALUES
  ((SELECT id FROM cms_pages WHERE slug='privacy-policy'), 'information_collection', 'Information Collection', 'We collect information you provide directly to us, such as your name, email address, phone number, shipping address, and payment details when you create an account, place an order, or contact us. We also automatically collect certain information about your device, browser, and usage patterns through cookies and similar technologies.', 'Database', 1),
  ((SELECT id FROM cms_pages WHERE slug='privacy-policy'), 'cookies', 'Cookies', 'We use cookies to remember your preferences, keep you logged in, and improve your shopping experience. Cookies are small files stored on your device that help us recognize you on subsequent visits. You can manage cookie preferences in your browser settings.', 'Cookie', 2),
  ((SELECT id FROM cms_pages WHERE slug='privacy-policy'), 'analytics', 'Analytics', 'We use analytics tools to understand how visitors use our website. This helps us improve site performance, identify popular products, and enhance the user experience. Analytics data is aggregated and does not identify individual users.', 'BarChart3', 3),
  ((SELECT id FROM cms_pages WHERE slug='privacy-policy'), 'payment_information', 'Payment Information', 'Payment is processed through our secure payment gateway, Paystack. We do not store your full card details on our servers. Payment information is encrypted and handled in compliance with PCI-DSS standards.', 'CreditCard', 4),
  ((SELECT id FROM cms_pages WHERE slug='privacy-policy'), 'security', 'Security', 'We take data security seriously. We use SSL encryption for all data transmitted on our website, secure storage for personal data, and regular security audits. However, no method of transmission over the internet is 100% secure, and we cannot guarantee absolute security.', 'ShieldCheck', 5),
  ((SELECT id FROM cms_pages WHERE slug='privacy-policy'), 'data_retention', 'Data Retention', 'We retain your personal information for as long as your account is active or as needed to provide our services. We may retain certain information after account closure for legal, accounting, or fraud prevention purposes.', 'Archive', 6),
  ((SELECT id FROM cms_pages WHERE slug='privacy-policy'), 'customer_rights', 'Customer Rights', 'You have the right to access, correct, or delete your personal data. You can update your profile information from your account dashboard. To request data deletion, contact our support team.', 'UserCheck', 7),
  ((SELECT id FROM cms_pages WHERE slug='privacy-policy'), 'marketing', 'Marketing', 'With your consent, we may send you promotional emails about new arrivals, exclusive offers, and fashion insights. You can unsubscribe at any time by clicking the unsubscribe link in any email or updating your preferences in your account.', 'Mail', 8),
  ((SELECT id FROM cms_pages WHERE slug='privacy-policy'), 'third_party_services', 'Third-Party Services', 'We use third-party services for payment processing (Paystack), analytics, and email delivery. These providers have their own privacy policies and are bound by data protection agreements. We only share information necessary to provide our services.', 'Share2', 9),
  ((SELECT id FROM cms_pages WHERE slug='privacy-policy'), 'account_deletion', 'Account Deletion', 'To delete your account and associated personal data, contact our support team at favenue37@gmail.com. We will process your request in accordance with applicable data protection laws. Certain data may be retained for legal or accounting purposes.', 'Trash2', 10),
  ((SELECT id FROM cms_pages WHERE slug='privacy-policy'), 'contact_information', 'Contact Information', 'If you have questions about this Privacy Policy or how we handle your data, contact us at favenue37@gmail.com or through our Contact Us page. We are committed to resolving your privacy concerns promptly.', 'Mail', 11)
ON CONFLICT (page_id, section_key) DO NOTHING;

-- TERMS & CONDITIONS
INSERT INTO cms_pages (slug, title, page_type, hero_title, hero_subtitle, meta_description, status, sort_order)
VALUES ('terms', 'Terms & Conditions', 'legal', 'Terms & Conditions', 'The rules and terms for using our service', 'Read the Fashion Avenue Style Terms and Conditions governing the use of our website and services.', 'published', 11)
ON CONFLICT (slug) DO NOTHING;

INSERT INTO cms_sections (page_id, section_key, title, body, icon, sort_order) VALUES
  ((SELECT id FROM cms_pages WHERE slug='terms'), 'user_responsibilities', 'User Responsibilities', 'By using our website, you agree to provide accurate information, use our services legally, and not attempt to disrupt or compromise our systems. You are responsible for maintaining the confidentiality of your account credentials.', 'User', 1),
  ((SELECT id FROM cms_pages WHERE slug='terms'), 'orders', 'Orders', 'All orders are subject to availability and confirmation. We reserve the right to refuse or cancel any order at our discretion. Prices and availability are subject to change without notice.', 'ShoppingBag', 2),
  ((SELECT id FROM cms_pages WHERE slug='terms'), 'pricing', 'Pricing', 'All prices are listed in Nigerian Naira (NGN) unless otherwise stated. We strive for accuracy in pricing, but errors may occur. We reserve the right to correct pricing errors and will notify you before processing affected orders.', 'Tag', 3),
  ((SELECT id FROM cms_pages WHERE slug='terms'), 'payments', 'Payments', 'Payment must be received in full before orders are processed. We accept major debit cards, credit cards, bank transfers, and Paystack-secured payments. Cash on delivery is available in select Lagos areas.', 'CreditCard', 4),
  ((SELECT id FROM cms_pages WHERE slug='terms'), 'shipping', 'Shipping', 'We ship across Nigeria and internationally. Delivery times vary by location. Shipping costs are calculated at checkout. We are not responsible for delays caused by courier services or customs.', 'Truck', 5),
  ((SELECT id FROM cms_pages WHERE slug='terms'), 'returns', 'Returns', 'Returns are accepted within 7 days of delivery. Items must be in original condition with tags attached. Certain items are non-returnable for hygiene reasons. See our Return & Refund Policy for full details.', 'RefreshCw', 6),
  ((SELECT id FROM cms_pages WHERE slug='terms'), 'refunds', 'Refunds', 'Refunds are processed within 5-10 business days of receiving returned items. Refunds are issued to the original payment method. Shipping fees are non-refundable unless the return is due to our error.', 'RotateCcw', 7),
  ((SELECT id FROM cms_pages WHERE slug='terms'), 'intellectual_property', 'Intellectual Property', 'All content on this website, including text, images, logos, and designs, is the property of Fashion Avenue Style or its licensors. You may not reproduce, distribute, or use our content without written permission.', 'Copyright', 8),
  ((SELECT id FROM cms_pages WHERE slug='terms'), 'copyright', 'Copyright', 'All materials on this site are protected by copyright laws. Unauthorized use of any content constitutes a violation of these terms and may result in legal action.', 'Copyright', 9),
  ((SELECT id FROM cms_pages WHERE slug='terms'), 'limitation_of_liability', 'Limitation of Liability', 'Fashion Avenue Style shall not be liable for any indirect, incidental, or consequential damages arising from the use of our website or products. Our liability is limited to the value of the products purchased.', 'ShieldX', 10),
  ((SELECT id FROM cms_pages WHERE slug='terms'), 'governing_law', 'Governing Law', 'These terms are governed by the laws of the Federal Republic of Nigeria. Any disputes shall be resolved in the courts of Lagos State, Nigeria.', 'Scale', 11),
  ((SELECT id FROM cms_pages WHERE slug='terms'), 'account_suspension', 'Account Suspension', 'We reserve the right to suspend or terminate accounts that violate these terms, engage in fraudulent activity, or abuse our services. We will notify you of any account action taken.', 'Ban', 12),
  ((SELECT id FROM cms_pages WHERE slug='terms'), 'prohibited_activities', 'Prohibited Activities', 'You may not use our website for illegal activities, fraud, unauthorized commerce, harassment, or to distribute malware. Violations will result in account termination and may be reported to authorities.', 'XCircle', 13)
ON CONFLICT (page_id, section_key) DO NOTHING;

-- SHIPPING POLICY
INSERT INTO cms_pages (slug, title, page_type, hero_title, hero_subtitle, meta_description, status, sort_order)
VALUES ('shipping-policy', 'Shipping Policy', 'legal', 'Shipping Policy', 'How we deliver your orders', 'Learn about Fashion Avenue Style shipping policies including processing times, delivery times, shipping fees, and international shipping.', 'published', 12)
ON CONFLICT (slug) DO NOTHING;

INSERT INTO cms_sections (page_id, section_key, title, body, icon, sort_order) VALUES
  ((SELECT id FROM cms_pages WHERE slug='shipping-policy'), 'processing_time', 'Processing Time', 'Orders are processed within 1-2 business days of payment confirmation. During sales events or holidays, processing may take up to 3 business days. You will receive an email confirmation when your order is shipped.', 'Clock', 1),
  ((SELECT id FROM cms_pages WHERE slug='shipping-policy'), 'delivery_time', 'Delivery Time', 'Lagos: 1-3 business days. Other Nigerian cities: 3-7 business days. International: 7-21 business days depending on destination and customs processing.', 'Truck', 2),
  ((SELECT id FROM cms_pages WHERE slug='shipping-policy'), 'shipping_fees', 'Shipping Fees', 'Lagos delivery starts at N1,500. Other Nigerian states start at N2,500. International shipping rates are calculated at checkout based on destination and package weight. Free shipping is available on orders above N50,000 within Nigeria.', 'NairaSign', 3),
  ((SELECT id FROM cms_pages WHERE slug='shipping-policy'), 'international_shipping', 'International Shipping', 'We ship worldwide via reputable courier services. International orders may be subject to customs duties and taxes, which are the responsibility of the recipient. Delivery times vary by country.', 'Globe', 4),
  ((SELECT id FROM cms_pages WHERE slug='shipping-policy'), 'lost_packages', 'Lost Packages', 'If your package is not delivered within the expected timeframe, please contact support. We will investigate with the courier and arrange a replacement or refund for confirmed lost packages.', 'PackageSearch', 5),
  ((SELECT id FROM cms_pages WHERE slug='shipping-policy'), 'delayed_orders', 'Delayed Orders', 'Delivery delays can occur due to weather, customs, courier issues, or high-demand periods. If your order is significantly delayed, contact us and we will provide updates and work to resolve the issue.', 'Clock', 6)
ON CONFLICT (page_id, section_key) DO NOTHING;

-- RETURN & REFUND POLICY
INSERT INTO cms_pages (slug, title, page_type, hero_title, hero_subtitle, meta_description, status, sort_order)
VALUES ('return-policy', 'Return & Refund Policy', 'legal', 'Return & Refund Policy', 'Our commitment to your satisfaction', 'Read the Fashion Avenue Style Return and Refund Policy including return windows, eligible products, refund timelines, and the return process.', 'published', 13)
ON CONFLICT (slug) DO NOTHING;

INSERT INTO cms_sections (page_id, section_key, title, body, icon, sort_order) VALUES
  ((SELECT id FROM cms_pages WHERE slug='return-policy'), 'return_window', 'Return Window', 'You may return items within 7 days of delivery. The 7-day period begins from the date you receive your order. Returns initiated after 7 days will not be accepted.', 'Calendar', 1),
  ((SELECT id FROM cms_pages WHERE slug='return-policy'), 'eligible_products', 'Eligible Products', 'Items must be unworn, unwashed, and in their original condition with all tags and packaging intact. Shoes must be in their original box. Accessories must include all original packaging.', 'CheckCircle', 2),
  ((SELECT id FROM cms_pages WHERE slug='return-policy'), 'non_returnable_products', 'Non-Returnable Products', 'For hygiene and safety reasons, the following items cannot be returned: underwear, swimwear, earrings, fragrances, and items marked as final sale. These items are clearly marked on the product page.', 'XCircle', 3),
  ((SELECT id FROM cms_pages WHERE slug='return-policy'), 'refund_timeline', 'Refund Timeline', 'Refunds are processed within 5-10 business days of receiving and inspecting the returned items. Refunds are issued to the original payment method. Bank transfers may take additional time to reflect in your account.', 'Clock', 4),
  ((SELECT id FROM cms_pages WHERE slug='return-policy'), 'exchanges', 'Exchanges', 'You may exchange items for a different size or color within 7 days, subject to availability. Contact our support team to arrange an exchange. If the requested item is unavailable, a refund will be issued.', 'RefreshCw', 5),
  ((SELECT id FROM cms_pages WHERE slug='return-policy'), 'damaged_items', 'Damaged Items', 'If you receive a damaged or defective item, contact us within 48 hours with photos of the damage. We will arrange a free replacement or full refund. Do not return damaged items without contacting us first.', 'AlertTriangle', 6),
  ((SELECT id FROM cms_pages WHERE slug='return-policy'), 'return_process', 'Return Process', '1. Contact support or initiate a return from your account. 2. Receive a return authorization and instructions. 3. Pack items securely in original packaging. 4. Ship to the provided return address. 5. We inspect and process your refund within 5-10 business days.', 'ListOrdered', 7)
ON CONFLICT (page_id, section_key) DO NOTHING;

-- COOKIE POLICY
INSERT INTO cms_pages (slug, title, page_type, hero_title, hero_subtitle, meta_description, status, sort_order)
VALUES ('cookie-policy', 'Cookie Policy', 'legal', 'Cookie Policy', 'How we use cookies', 'Learn about how Fashion Avenue Style uses cookies to improve your browsing experience and how you can manage them.', 'published', 14)
ON CONFLICT (slug) DO NOTHING;

INSERT INTO cms_sections (page_id, section_key, title, body, icon, sort_order) VALUES
  ((SELECT id FROM cms_pages WHERE slug='cookie-policy'), 'essential_cookies', 'Essential Cookies', 'Essential cookies are necessary for the website to function correctly. They enable core functionality such as security, session management, and shopping cart operations. These cookies cannot be disabled.', 'Cookie', 1),
  ((SELECT id FROM cms_pages WHERE slug='cookie-policy'), 'analytics_cookies', 'Analytics Cookies', 'Analytics cookies help us understand how visitors interact with our website. They provide information about pages visited, time spent, and error messages, which helps us improve the user experience.', 'BarChart3', 2),
  ((SELECT id FROM cms_pages WHERE slug='cookie-policy'), 'marketing_cookies', 'Marketing Cookies', 'Marketing cookies are used to deliver relevant advertisements and track the effectiveness of marketing campaigns. They may be set by us or our advertising partners.', 'Megaphone', 3),
  ((SELECT id FROM cms_pages WHERE slug='cookie-policy'), 'preferences', 'Preferences', 'Preference cookies remember your settings and choices, such as language, region, and display preferences. They provide a more personalized browsing experience.', 'Settings', 4),
  ((SELECT id FROM cms_pages WHERE slug='cookie-policy'), 'cookie_management', 'Cookie Management', 'You can manage or delete cookies through your browser settings. Most browsers allow you to refuse cookies or alert you when cookies are being sent. Disabling certain cookies may affect website functionality.', 'SlidersHorizontal', 5)
ON CONFLICT (page_id, section_key) DO NOTHING;

-- AUTHENTICITY GUARANTEE
INSERT INTO cms_pages (slug, title, page_type, hero_title, hero_subtitle, meta_description, status, sort_order)
VALUES ('authenticity', 'Authenticity Guarantee', 'standard', 'Authenticity Guarantee', 'Our promise of genuine products', 'Fashion Avenue Style guarantees the authenticity of every product. Learn about our quality assurance, product inspection, and trusted suppliers.', 'published', 5)
ON CONFLICT (slug) DO NOTHING;

INSERT INTO cms_sections (page_id, section_key, title, body, icon, sort_order) VALUES
  ((SELECT id FROM cms_pages WHERE slug='authenticity'), 'quality_assurance', 'Quality Assurance', 'Every product in our catalog undergoes a rigorous quality check before it is listed. We verify materials, stitching, packaging, and labeling to ensure you receive only genuine, high-quality items.', 'BadgeCheck', 1),
  ((SELECT id FROM cms_pages WHERE slug='authenticity'), 'product_inspection', 'Product Inspection', 'Our team inspects each item before it is shipped to you. We check for defects, verify authenticity tags and labels, and ensure the product matches its description and images.', 'Search', 2),
  ((SELECT id FROM cms_pages WHERE slug='authenticity'), 'trusted_suppliers', 'Trusted Suppliers', 'We source our products exclusively from authorized distributors, brand partners, and trusted suppliers. We do not deal in counterfeit or grey-market goods. Every supplier is vetted for authenticity and reliability.', 'Handshake', 3),
  ((SELECT id FROM cms_pages WHERE slug='authenticity'), 'customer_protection', 'Customer Protection', 'If you ever receive a product you believe is not authentic, contact us immediately. We offer a full refund or replacement, plus an investigation into the source. Your trust is our highest priority.', 'ShieldCheck', 4)
ON CONFLICT (page_id, section_key) DO NOTHING;

-- SIZE GUIDE
INSERT INTO cms_pages (slug, title, page_type, hero_title, hero_subtitle, meta_description, status, sort_order)
VALUES ('size-guide', 'Size Guide', 'standard', 'Size Guide', 'Find your perfect fit', 'Use the Fashion Avenue Style size guide to find the right size for men''s clothing, women''s clothing, shoes, and accessories.', 'published', 6)
ON CONFLICT (slug) DO NOTHING;

INSERT INTO cms_sections (page_id, section_key, title, body, icon, sort_order) VALUES
  ((SELECT id FROM cms_pages WHERE slug='size-guide'), 'mens_clothing', 'Men''s Clothing', 'Sizes: XS (34-36), S (36-38), M (38-40), L (40-42), XL (42-44), XXL (44-46), XXXL (46-48). Measurements are in inches and represent chest size. For a relaxed fit, size up. For a slim fit, size down.', 'User', 1),
  ((SELECT id FROM cms_pages WHERE slug='size-guide'), 'womens_clothing', 'Women''s Clothing', 'Sizes: XS (32-34), S (34-36), M (36-38), L (38-40), XL (40-42), XXL (42-44). Measurements are in inches and represent bust size. For a loose fit, size up. For a fitted look, choose your exact size.', 'User', 2),
  ((SELECT id FROM cms_pages WHERE slug='size-guide'), 'shoes', 'Shoes', 'Men''s shoe sizes (US): 7, 7.5, 8, 8.5, 9, 9.5, 10, 10.5, 11, 12. Women''s shoe sizes (US): 5, 5.5, 6, 6.5, 7, 7.5, 8, 8.5, 9, 10. Measure your foot from heel to longest toe and match to the size chart.', 'Footprints', 3),
  ((SELECT id FROM cms_pages WHERE slug='size-guide'), 'accessories', 'Accessories', 'Belts: Choose the same size as your pants waist size. Hats: Measure around your head above ears. Bags: One size unless specified. Watches: Bracelet length is adjustable. See product descriptions for specific sizing.', 'Watch', 4)
ON CONFLICT (page_id, section_key) DO NOTHING;

-- ============================================================
-- CAREER POSTINGS (3 sample positions)
-- ============================================================
INSERT INTO career_postings (title, department, location, type, description, requirements, benefits, salary_range) VALUES
  ('Customer Support Specialist', 'Customer Care', 'Lagos, Nigeria', 'full-time',
   'Join our customer care team and provide exceptional support to our customers across multiple channels including email, chat, and phone.',
   'Excellent communication skills. Experience in customer service. Familiarity with e-commerce. Ability to work shifts including weekends.',
   'Competitive salary. Health insurance. Staff discount. Career growth opportunities. 24/7 support training.',
   'Negotiable'),
  ('Fashion Buyer', 'Merchandising', 'Lagos, Nigeria', 'full-time',
   'Curate our product collections by identifying trends, sourcing from suppliers, and ensuring our catalog meets the highest standards of quality and style.',
   'Degree in Fashion or related field. 2+ years buying experience. Strong fashion sense. Negotiation skills. Supplier network a plus.',
   'Competitive salary. Travel opportunities. Health insurance. Staff discount. Performance bonuses.',
   'Negotiable'),
  ('Warehouse Associate', 'Operations', 'Lagos, Nigeria', 'full-time',
   'Help us fulfill orders accurately and efficiently. You will handle inventory, pack orders, and coordinate with the shipping team.',
   'Physical fitness. Attention to detail. Basic computer skills. Ability to work in a fast-paced environment.',
   'Competitive salary. Health insurance. Staff discount. Overtime pay. Career advancement.',
   'Negotiable')
ON CONFLICT DO NOTHING;

-- ============================================================
-- CERTIFICATES (3 placeholder entries)
-- ============================================================
INSERT INTO certificates (title, type, description, issuing_authority, date_issued, sort_order) VALUES
  ('CAC Certificate', 'cac', 'Corporate Affairs Commission registration certificate for Fashion Avenue Style.', 'Corporate Affairs Commission, Nigeria', '2021-01-15', 1),
  ('Tax Certificate', 'tax', 'Valid tax clearance certificate confirming compliance with Nigerian tax regulations.', 'Federal Inland Revenue Service', '2024-01-01', 2),
  ('Paystack Verified Business', 'partnership', 'Verified business partner with Paystack, confirming our payment processing compliance and security.', 'Paystack', '2021-03-01', 3)
ON CONFLICT DO NOTHING;

-- ============================================================
-- MEDIA ITEMS (3 placeholder entries)
-- ============================================================
INSERT INTO media_items (title, type, excerpt, body, outlet, published_date, sort_order) VALUES
  ('Fashion Avenue Style Launches Online Store', 'news',
   'Lagos-based fashion retailer expands to e-commerce, bringing premium fashion to customers nationwide.',
   'Fashion Avenue Style, a trusted name in Lagos fashion retail, has officially launched its online store. The platform offers a curated selection of authentic designer clothing, footwear, and accessories, with nationwide delivery and international shipping.',
   'Fashion Weekly Nigeria', '2021-06-01', 1),
  ('Featured in Lagos Fashion Magazine', 'press',
   'Fashion Avenue Style was featured in the annual Lagos Fashion Magazine spotlight on rising retail brands.',
   'We are proud to be recognized by Lagos Fashion Magazine as one of the city''s rising fashion retail brands. The feature highlights our commitment to authenticity, customer service, and community impact.',
   'Lagos Fashion Magazine', '2023-03-15', 2),
  ('Customer Service Excellence Award', 'award',
   'Recognized for outstanding customer satisfaction and support in the e-commerce fashion sector.',
   'Fashion Avenue Style received the Customer Service Excellence Award for achieving a 98% customer satisfaction rate and maintaining 24/7 support availability.',
   'Nigeria E-commerce Awards', '2024-01-20', 3)
ON CONFLICT DO NOTHING;
