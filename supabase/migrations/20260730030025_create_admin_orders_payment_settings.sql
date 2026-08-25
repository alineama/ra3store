/*
# Create orders, payment_methods, and site_settings tables (single-tenant, no auth)

1. New Tables
- `orders`
  - `id` (uuid, primary key)
  - `order_number` (text, unique) — human-friendly e.g. 'RA3-2401'
  - `customer_name` (text)
  - `customer_phone` (text)
  - `governorate` (text)
  - `city` (text)
  - `street` (text)
  - `building` (text)
  - `notes` (text)
  - `items` (jsonb) — array of {productId, name, size, color, quantity, price, image}
  - `subtotal` (numeric)
  - `shipping` (numeric)
  - `total` (numeric)
  - `payment_method` (text) — 'card' | 'cod' | 'wallet' | 'installment'
  - `status` (text) — 'placed' | 'processing' | 'shipped' | 'delivered' | 'cancelled'
  - `created_at` (timestamptz)
- `payment_methods`
  - `id` (text, primary key) — 'card' | 'cod' | 'wallet' | 'installment'
  - `name_en` (text), `name_ar` (text)
  - `description_en` (text), `description_ar` (text)
  - `enabled` (boolean, default true)
  - `sort_order` (int, default 0)
  - `created_at` (timestamptz)
- `site_settings`
  - `id` (int, primary key, always 1 — singleton row)
  - Hero, statement, story, craft, newsletter, contact, footer, social fields (en/ar)
  - `updated_at` (timestamptz)
2. Security
- RLS enabled on all tables.
- Single-tenant (no sign-in): anon + authenticated get full CRUD (data is intentionally shared).
3. Seed Data
- Insert 4 default payment methods with descriptions.
- Insert 1 default site_settings row with default content from the app.
*/

-- ORDERS
CREATE TABLE IF NOT EXISTS orders (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  order_number text UNIQUE NOT NULL,
  customer_name text NOT NULL,
  customer_phone text NOT NULL,
  governorate text NOT NULL DEFAULT '',
  city text NOT NULL DEFAULT '',
  street text NOT NULL DEFAULT '',
  building text NOT NULL DEFAULT '',
  notes text NOT NULL DEFAULT '',
  items jsonb NOT NULL DEFAULT '[]'::jsonb,
  subtotal numeric NOT NULL DEFAULT 0,
  shipping numeric NOT NULL DEFAULT 0,
  total numeric NOT NULL DEFAULT 0,
  payment_method text NOT NULL DEFAULT 'cod',
  status text NOT NULL DEFAULT 'placed' CHECK (status IN ('placed','processing','shipped','delivered','cancelled')),
  created_at timestamptz DEFAULT now()
);

ALTER TABLE orders ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "anon_select_orders" ON orders;
CREATE POLICY "anon_select_orders" ON orders FOR SELECT TO anon, authenticated USING (true);
DROP POLICY IF EXISTS "anon_insert_orders" ON orders;
CREATE POLICY "anon_insert_orders" ON orders FOR INSERT TO anon, authenticated WITH CHECK (true);
DROP POLICY IF EXISTS "anon_update_orders" ON orders;
CREATE POLICY "anon_update_orders" ON orders FOR UPDATE TO anon, authenticated USING (true) WITH CHECK (true);
DROP POLICY IF EXISTS "anon_delete_orders" ON orders;
CREATE POLICY "anon_delete_orders" ON orders FOR DELETE TO anon, authenticated USING (true);

CREATE INDEX IF NOT EXISTS idx_orders_status ON orders(status);
CREATE INDEX IF NOT EXISTS idx_orders_created_at ON orders(created_at DESC);

-- PAYMENT METHODS
CREATE TABLE IF NOT EXISTS payment_methods (
  id text PRIMARY KEY,
  name_en text NOT NULL,
  name_ar text NOT NULL,
  description_en text NOT NULL DEFAULT '',
  description_ar text NOT NULL DEFAULT '',
  enabled boolean NOT NULL DEFAULT true,
  sort_order int NOT NULL DEFAULT 0,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE payment_methods ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "anon_select_payment_methods" ON payment_methods;
CREATE POLICY "anon_select_payment_methods" ON payment_methods FOR SELECT TO anon, authenticated USING (true);
DROP POLICY IF EXISTS "anon_insert_payment_methods" ON payment_methods;
CREATE POLICY "anon_insert_payment_methods" ON payment_methods FOR INSERT TO anon, authenticated WITH CHECK (true);
DROP POLICY IF EXISTS "anon_update_payment_methods" ON payment_methods;
CREATE POLICY "anon_update_payment_methods" ON payment_methods FOR UPDATE TO anon, authenticated USING (true) WITH CHECK (true);
DROP POLICY IF EXISTS "anon_delete_payment_methods" ON payment_methods;
CREATE POLICY "anon_delete_payment_methods" ON payment_methods FOR DELETE TO anon, authenticated USING (true);

-- SITE SETTINGS (singleton)
CREATE TABLE IF NOT EXISTS site_settings (
  id int PRIMARY KEY DEFAULT 1 CHECK (id = 1),
  hero_headline_en text NOT NULL DEFAULT '',
  hero_headline_ar text NOT NULL DEFAULT '',
  hero_subtext_en text NOT NULL DEFAULT '',
  hero_subtext_ar text NOT NULL DEFAULT '',
  statement_headline_en text NOT NULL DEFAULT '',
  statement_headline_ar text NOT NULL DEFAULT '',
  statement_text_en text NOT NULL DEFAULT '',
  statement_text_ar text NOT NULL DEFAULT '',
  story_title_en text NOT NULL DEFAULT '',
  story_title_ar text NOT NULL DEFAULT '',
  story_text_en text NOT NULL DEFAULT '',
  story_text_ar text NOT NULL DEFAULT '',
  craft_f1_en text NOT NULL DEFAULT '',
  craft_f1_ar text NOT NULL DEFAULT '',
  craft_f2_en text NOT NULL DEFAULT '',
  craft_f2_ar text NOT NULL DEFAULT '',
  craft_f3_en text NOT NULL DEFAULT '',
  craft_f3_ar text NOT NULL DEFAULT '',
  craft_f4_en text NOT NULL DEFAULT '',
  craft_f4_ar text NOT NULL DEFAULT '',
  newsletter_headline_en text NOT NULL DEFAULT '',
  newsletter_headline_ar text NOT NULL DEFAULT '',
  newsletter_text_en text NOT NULL DEFAULT '',
  newsletter_text_ar text NOT NULL DEFAULT '',
  contact_whatsapp text NOT NULL DEFAULT '',
  contact_email text NOT NULL DEFAULT '',
  contact_hours_en text NOT NULL DEFAULT '',
  contact_hours_ar text NOT NULL DEFAULT '',
  footer_statement_en text NOT NULL DEFAULT '',
  footer_statement_ar text NOT NULL DEFAULT '',
  instagram_url text NOT NULL DEFAULT '#',
  facebook_url text NOT NULL DEFAULT '#',
  twitter_url text NOT NULL DEFAULT '#',
  youtube_url text NOT NULL DEFAULT '#',
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE site_settings ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "anon_select_site_settings" ON site_settings;
CREATE POLICY "anon_select_site_settings" ON site_settings FOR SELECT TO anon, authenticated USING (true);
DROP POLICY IF EXISTS "anon_insert_site_settings" ON site_settings;
CREATE POLICY "anon_insert_site_settings" ON site_settings FOR INSERT TO anon, authenticated WITH CHECK (true);
DROP POLICY IF EXISTS "anon_update_site_settings" ON site_settings;
CREATE POLICY "anon_update_site_settings" ON site_settings FOR UPDATE TO anon, authenticated USING (true) WITH CHECK (true);
DROP POLICY IF EXISTS "anon_delete_site_settings" ON site_settings;
CREATE POLICY "anon_delete_site_settings" ON site_settings FOR DELETE TO anon, authenticated USING (true);

-- SEED PAYMENT METHODS
INSERT INTO payment_methods (id, name_en, name_ar, description_en, description_ar, enabled, sort_order) VALUES
('card', 'Credit / Debit Card', 'بطاقة ائتمان / خصم', 'Pay securely with your Visa or Mastercard. Your payment is processed instantly and encrypted for your safety.', 'ادفع بأمان باستخدام بطاقة فيزا أو ماستركارد. يتم معالجة الدفع فورًا ومشفّر لسلامتك.', true, 1),
('cod', 'Cash on Delivery', 'الدفع عند الاستلام', 'Pay in cash when your order arrives at your door. No need for a card — just pay the courier directly.', 'ادفع نقدًا عند وصول طلبك إلى بابك. لا حاجة لبطاقة — فقط ادفع للمندوب مباشرة.', true, 2),
('wallet', 'Digital Wallet', 'محفظة إلكترونية', 'Pay using your favorite digital wallet — Vodafone Cash, InstaPay, or Fawry. Quick and convenient.', 'ادفع باستخدام محفظتك الإلكترونية المفضلة — فودافون كاش أو إنستا باي أو فوري. سريع ومريح.', true, 3),
('installment', 'Installment Plan', 'قسطها على دفعات', 'Split your purchase into easy monthly installments. Available for orders above 1,500 EGP with select banks.', 'قسّم مشترياتك على دفعات شهرية مريحة. متاح للطلبات فوق 1,500 جنيه مع بنوك مختارة.', true, 4)
ON CONFLICT (id) DO NOTHING;

-- SEED SITE SETTINGS (singleton row with default content)
INSERT INTO site_settings (id, hero_headline_en, hero_headline_ar, hero_subtext_en, hero_subtext_ar, statement_headline_en, statement_headline_ar, statement_text_en, statement_text_ar, story_title_en, story_title_ar, story_text_en, story_text_ar, craft_f1_en, craft_f1_ar, craft_f2_en, craft_f2_ar, craft_f3_en, craft_f3_ar, craft_f4_en, craft_f4_ar, newsletter_headline_en, newsletter_headline_ar, newsletter_text_en, newsletter_text_ar, contact_whatsapp, contact_email, contact_hours_en, contact_hours_ar, footer_statement_en, footer_statement_ar, instagram_url, facebook_url, twitter_url, youtube_url) VALUES
(1,
'LEGACY ISN''T INHERITED. IT''S WORN.',
'إرث لا يُورث… بل يُرتدى',
'Inspired by the power of Egypt. Designed for those who choose to leave a mark.',
'تصاميم مستوحاة من قوة الحضارة المصرية، صُنعت لمن يختار أن يترك أثرًا.',
'FROM OUR ROOTS TO THE STREET.',
'من الجذور… إلى الشارع',
'RA3 reimagines Egyptian identity in a contemporary language. Every design carries a piece of our history, transforming it into a piece that expresses power, authenticity, and distinction.',
'RA3 يعيد تقديم الهوية المصرية بلغة معاصرة. كل تصميم يحمل جزءًا من تاريخنا، ويحوّله إلى قطعة تعبّر عن القوة، الأصالة والاختلاف.',
'THE STORY OF RA3',
'حكاية RA3',
'RA3 began from a simple feeling: we have a powerful identity, but we sometimes forget it amidst the crowd and similar designs. RA3 does not copy the past — it reinterprets it. We take the power, symbols, and art of Egyptian civilization and transform them into contemporary clothing that carries our identity to the street and the world.',
'حكاية RA3 بدأت من إحساس بسيط: إننا نملك هوية قوية، لكننا أحيانًا ننساها وسط الزحام والتصاميم المتشابهة. RA3 لا يعيد نسخ الماضي، بل يعيد تفسيره. نأخذ من الحضارة المصرية قوتها ورموزها وفنها، ونحوّلها إلى ملابس معاصرة تحمل هويتنا إلى الشارع والعالم.',
'Carefully Selected Materials','خامات مختارة بعناية',
'Premium Embroidery & Printing','تطريز وطباعة عالية الجودة',
'Authentic Egyptian Identity','هوية مصرية أصلية',
'Limited Edition Designs','تصميمات بإصدارات محدودة',
'Be Part of the New Civilization','كن جزءًا من الحضارة الجديدة',
'Subscribe to receive new drops and exclusive offers before everyone else.',
'اشترك لتصلك الإصدارات الجديدة والعروض الحصرية قبل الجميع.',
'+20 100 000 0000',
'support@ra3wear.com',
'Sat - Thu: 10AM - 8PM | Friday: 2PM - 8PM',
'السبت - الخميس: 10ص - 8م | الجمعة: 2م - 8م',
'RA3 transforms Egyptian heritage into a modern identity that can be worn.',
'RA3 يحوّل التراث المصري إلى هوية عصرية يمكن ارتداؤها.',
'#','#','#','#')
ON CONFLICT (id) DO NOTHING;