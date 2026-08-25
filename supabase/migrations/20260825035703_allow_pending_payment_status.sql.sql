/*
# Allow pending_payment order status

1. Changes
- Drop and recreate the CHECK constraint on `orders.status` to include 'pending_payment'.
- This status is used when a customer selects Paymob: the order is created before redirecting to Paymob, and marked as 'pending_payment' until payment is confirmed.
2. Security
- No RLS changes. Existing policies already allow anon CRUD.
3. Notes
- Idempotent: uses IF NOT EXISTS pattern via DO block.
*/

DO $$
BEGIN
  IF EXISTS (
    SELECT 1 FROM pg_constraint
    WHERE conname = 'orders_status_check'
      AND conrelid = 'orders'::regclass
  ) THEN
    ALTER TABLE orders DROP CONSTRAINT orders_status_check;
  END IF;
END $$;

ALTER TABLE orders
  ADD CONSTRAINT orders_status_check
  CHECK (status IN ('placed','pending_payment','processing','shipped','delivered','cancelled'));
