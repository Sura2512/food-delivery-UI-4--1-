-- Drop Address Table and Cleanup

-- First, remove any foreign key constraints from orders table that reference addresses
-- Note: Check your actual constraint name if this doesn't work
SET FOREIGN_KEY_CHECKS = 0;

-- Drop the foreign key constraint from orders to addresses (adjust constraint name if needed)
ALTER TABLE orders DROP FOREIGN KEY IF EXISTS FK_orders_address_id;
ALTER TABLE orders DROP FOREIGN KEY IF EXISTS fk_orders_address;

-- Drop address_id column from orders
ALTER TABLE orders DROP COLUMN IF EXISTS address_id;

-- Finally, drop the addresses table
DROP TABLE IF EXISTS addresses;

SET FOREIGN_KEY_CHECKS = 1;
