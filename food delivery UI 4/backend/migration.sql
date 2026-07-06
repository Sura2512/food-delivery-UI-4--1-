-- Migration Script: Remove Address Table and Integrate Address into User/Order Tables

-- Step 1: Add address columns to users table
ALTER TABLE users
ADD COLUMN full_name VARCHAR(255),
ADD COLUMN contact_number VARCHAR(20),
ADD COLUMN house_no VARCHAR(255),
ADD COLUMN street_address VARCHAR(255),
ADD COLUMN landmark VARCHAR(255),
ADD COLUMN city VARCHAR(100),
ADD COLUMN state VARCHAR(100),
ADD COLUMN country VARCHAR(100),
ADD COLUMN pincode VARCHAR(20);

-- Step 2: Add delivery address snapshot columns to orders table
ALTER TABLE orders
ADD COLUMN delivery_name VARCHAR(255),
ADD COLUMN delivery_phone VARCHAR(20),
ADD COLUMN delivery_house_no VARCHAR(255),
ADD COLUMN delivery_street_address VARCHAR(255),
ADD COLUMN delivery_landmark VARCHAR(255),
ADD COLUMN delivery_city VARCHAR(100),
ADD COLUMN delivery_state VARCHAR(100),
ADD COLUMN delivery_country VARCHAR(100),
ADD COLUMN delivery_pincode VARCHAR(20);

-- Step 3: Drop address_id foreign key constraint from orders table (if exists)
-- Note: You may need to adjust the constraint name based on your actual database
ALTER TABLE orders
DROP FOREIGN KEY IF EXISTS fk_orders_address;

-- Step 4: Drop address_id column from orders table
ALTER TABLE orders
DROP COLUMN IF EXISTS address_id;

-- Step 5: Drop addresses table
DROP TABLE IF EXISTS addresses;
