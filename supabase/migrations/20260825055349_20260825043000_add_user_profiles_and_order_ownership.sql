/*
# Add private customer profiles and order ownership

1. New Tables
- `profiles`
  - `id` (uuid, primary key, references the signed-in account)
  - `full_name`, `phone`, `governorate`, `city`, `street`, `building` — customer-owned contact and address details
  - `created_at`, `updated_at`

2. Modified Tables
- `orders`
  - `user_id` (uuid, nullable for older orders and guest checkout, defaults to the signed-in account)

3. Security
- Profiles are readable and writable only by their owner.
- Orders are readable, updateable, and deletable only by their owner.
- Guest checkout can still create an order without a user id, but cannot read orders.

4. Important Notes
- Existing orders remain intact and keep a null owner until a future signed-in order is placed.
- The database derives ownership from `auth.uid()` instead of trusting the browser.
*/

CREATE TABLE IF NOT EXISTS public.profiles (
  id uuid PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  full_name text NOT NULL DEFAULT '',
  phone text NOT NULL DEFAULT '',
  governorate text NOT NULL DEFAULT '',
  city text NOT NULL DEFAULT '',
  street text NOT NULL DEFAULT '',
  building text NOT NULL DEFAULT '',
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "profiles_select_own" ON public.profiles;
CREATE POLICY "profiles_select_own" ON public.profiles FOR SELECT TO authenticated USING (auth.uid() = id);
DROP POLICY IF EXISTS "profiles_insert_own" ON public.profiles;
CREATE POLICY "profiles_insert_own" ON public.profiles FOR INSERT TO authenticated WITH CHECK (auth.uid() = id);
DROP POLICY IF EXISTS "profiles_update_own" ON public.profiles;
CREATE POLICY "profiles_update_own" ON public.profiles FOR UPDATE TO authenticated USING (auth.uid() = id) WITH CHECK (auth.uid() = id);
DROP POLICY IF EXISTS "profiles_delete_own" ON public.profiles;
CREATE POLICY "profiles_delete_own" ON public.profiles FOR DELETE TO authenticated USING (auth.uid() = id);

ALTER TABLE public.orders ADD COLUMN IF NOT EXISTS user_id uuid REFERENCES auth.users(id) ON DELETE SET NULL;
ALTER TABLE public.orders ALTER COLUMN user_id SET DEFAULT auth.uid();
CREATE INDEX IF NOT EXISTS idx_orders_user_id_created_at ON public.orders(user_id, created_at DESC);

DROP POLICY IF EXISTS "anon_select_orders" ON public.orders;
CREATE POLICY "orders_select_own" ON public.orders FOR SELECT TO authenticated USING (auth.uid() = user_id);
DROP POLICY IF EXISTS "anon_insert_orders" ON public.orders;
CREATE POLICY "orders_insert_owner_or_guest" ON public.orders FOR INSERT TO anon, authenticated WITH CHECK ((auth.uid() IS NULL AND user_id IS NULL) OR auth.uid() = user_id);
DROP POLICY IF EXISTS "anon_update_orders" ON public.orders;
CREATE POLICY "orders_update_own" ON public.orders FOR UPDATE TO authenticated USING (auth.uid() = user_id) WITH CHECK (auth.uid() = user_id);
DROP POLICY IF EXISTS "anon_delete_orders" ON public.orders;
CREATE POLICY "orders_delete_own" ON public.orders FOR DELETE TO authenticated USING (auth.uid() = user_id);

REVOKE UPDATE ON public.profiles FROM authenticated;
GRANT UPDATE (full_name, phone, governorate, city, street, building) ON public.profiles TO authenticated;