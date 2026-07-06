-- Final Migration Script: Remove Address Table and Move Delivery Fields
-- Step 1: Add delivery fields to users table
ALTER TABLE users
    ADD COLUMN full_name VARCHAR(255),
    ADD COLUMN phone_number VARCHAR(20),
    ADD COLUMN house_number VARCHAR(255),
    ADD COLUMN street VARCHAR(255),
    ADD COLUMN landmark VARCHAR(255),
    ADD COLUMN city VARCHAR(100),
    ADD COLUMN state VARCHAR(100),
    ADD COLUMN country VARCHAR(100) DEFAULT 'India',
    ADD COLUMN pincode VARCHAR(20);

-- Step 2: Add delivery snapshot fields to orders table
ALTER TABLE orders
    ADD COLUMN delivery_full_name VARCHAR(255),
    ADD COLUMN delivery_phone_number VARCHAR(20),
    ADD COLUMN delivery_house_number VARCHAR(255),
    ADD COLUMN delivery_street VARCHAR(255),
    ADD COLUMN delivery_landmark VARCHAR(255),
    ADD COLUMN delivery_city VARCHAR(100),
    ADD COLUMN delivery_state VARCHAR(100),
    ADD COLUMN delivery_country VARCHAR(100),
    ADD COLUMN delivery_pincode VARCHAR(20);

-- Step 3: Remove old address columns from orders (if still present)
SET FOREIGN_KEY_CHECKS = 0;

-- Drop foreign key constraint from orders to addresses (adjust constraint name if needed)
ALTER TABLE orders
    DROP FOREIGN KEY IF EXISTS FK_orders_address_id,
    DROP FOREIGN KEY IF EXISTS fk_orders_address,
    DROP FOREIGN KEY IF EXISTS FK_orders_address,
    DROP FOREIGN KEY IF EXISTS fk_orders_address_id;

-- Remove address_id column from orders
ALTER TABLE orders
    DROP COLUMN IF EXISTS address_id;

-- Step 4: Drop addresses table completely
DROP TABLE IF EXISTS addresses;

SET FOREIGN_KEY_CHECKS = 1;
