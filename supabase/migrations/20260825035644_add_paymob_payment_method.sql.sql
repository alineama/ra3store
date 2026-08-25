/*
# Add Paymob payment method

1. Changes
- Insert a new row in `payment_methods` with id 'paymob' for Paymob card/wallet checkout.
- Add `paymob_order_id` (bigint) and `paymob_payment_id` (text) columns to `orders` to track Paymob transaction references.
2. Security
- No new tables. Existing RLS policies on `payment_methods` and `orders` already allow anon CRUD (single-tenant app).
3. Notes
- Idempotent: uses ON CONFLICT DO NOTHING for the seed row and IF NOT EXISTS for the columns.
*/

INSERT INTO payment_methods (id, name_en, name_ar, description_en, description_ar, enabled, sort_order)
VALUES (
  'paymob',
  'Paymob (Card / Wallet)',
  'باي موب (بطاقة / محفظة)',
  'Pay securely with Paymob using your card or digital wallet. You will be redirected to a secure payment page to complete your order.',
  'ادفع بأمان عبر باي موب باستخدام بطاقتك أو محفظتك الإلكترونية. سيتم تحويلك إلى صفحة دفع آمنة لإتمام طلبك.',
  true,
  0
)
ON CONFLICT (id) DO NOTHING;

ALTER TABLE orders ADD COLUMN IF NOT EXISTS paymob_order_id bigint;
ALTER TABLE orders ADD COLUMN IF NOT EXISTS paymob_payment_id text;
