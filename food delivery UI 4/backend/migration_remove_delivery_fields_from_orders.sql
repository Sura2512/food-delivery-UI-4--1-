-- MySQL Migration Script to Remove Delivery Fields from Orders Table
-- Run this script in your MySQL database

-- Check if columns exist before dropping
ALTER TABLE orders 
DROP COLUMN IF EXISTS delivery_full_name,
DROP COLUMN IF EXISTS delivery_phone_number,
DROP COLUMN IF EXISTS delivery_house_number,
DROP COLUMN IF EXISTS delivery_street,
DROP COLUMN IF EXISTS delivery_landmark,
DROP COLUMN IF EXISTS delivery_city,
DROP COLUMN IF EXISTS delivery_state,
DROP COLUMN IF EXISTS delivery_country,
DROP COLUMN IF EXISTS delivery_pincode;

-- Verify the changes
DESCRIBE orders;
