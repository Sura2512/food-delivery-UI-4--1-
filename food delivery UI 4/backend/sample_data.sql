-- Sample Data for Food Delivery Application
-- Insert into restaurants table

INSERT INTO restaurants (name, rating, cuisine, delivery_time, image, address, pure_veg, offer, seller_id) VALUES
('Pizza Express', 4.5, 'Italian, Pizza', '30 min', 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=600&q=80', '123 Main St', FALSE, TRUE, NULL),
('Biryani House', 4.7, 'Indian, Biryani', '35 min', 'https://images.unsplash.com/photo-1631515243349-e0cb75fb8d3a?w=600&q=80', '456 Oak Ave', FALSE, TRUE, NULL),
('Burger King', 4.3, 'American, Burgers, Fast Food', '20 min', 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600&q=80', '789 Elm St', FALSE, FALSE, NULL),
('Green Garden', 4.8, 'Indian, Vegetarian, Healthy', '25 min', 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=600&q=80', '321 Pine Rd', TRUE, TRUE, NULL),
('Dragon Wok', 4.4, 'Chinese, Asian, Fast Food', '28 min', 'https://images.unsplash.com/photo-1612929633738-8fe44f7ec841?w=600&q=80', '654 Maple Dr', FALSE, FALSE, NULL),
('Seafood Paradise', 4.6, 'Seafood, Fish, Indian', '40 min', 'https://images.unsplash.com/photo-1559847844-5315695dadae?w=600&q=80', '987 Cedar Ln', FALSE, TRUE, NULL),
('South Indian Delights', 4.5, 'South Indian, Indian', '32 min', 'https://images.unsplash.com/photo-1630384060421-cb2a63a20a3e?w=600&q=80', '135 Birch Way', FALSE, FALSE, NULL),
('Dessert Paradise', 4.9, 'Desserts, Sweets, Bakery', '15 min', 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=600&q=80', '246 Spruce St', TRUE, TRUE, NULL),
('Coffee Corner', 4.2, 'Coffee, Beverages, Cafe', '10 min', 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=600&q=80', '357 Willow Rd', TRUE, FALSE, NULL),
('North Indian Restaurant', 4.6, 'North Indian, Indian', '30 min', 'https://images.unsplash.com/photo-1625947639511-067c5354c3a5?w=600&q=80', '468 Aspen Dr', FALSE, TRUE, NULL);

-- Insert into foods table (linking to restaurants)

-- Pizza Express Foods
INSERT INTO foods (name, description, price, image_url, category, restaurant_id) VALUES
('Margherita Pizza', 'Fresh tomato, mozzarella, and basil pizza', 299, 'https://images.unsplash.com/photo-1604068549290-dea0e4a305ca?w=500', 'Pizza', 1),
('Pepperoni Pizza', 'Classic pepperoni with mozzarella cheese', 349, 'https://images.unsplash.com/photo-1628840042765-356cda07f4ee?w=500', 'Pizza', 1),
('Veggie Supreme', 'Mixed vegetables with mozzarella', 329, 'https://images.unsplash.com/photo-1511689915169-1f7f11e96a26?w=500', 'Pizza', 1);

-- Biryani House Foods
INSERT INTO foods (name, description, price, image_url, category, restaurant_id) VALUES
('Chicken Biryani', 'Fragrant basmati rice with tender chicken', 349, 'https://images.unsplash.com/photo-1631515243349-e0cb75fb8d3a?w=500', 'Biryani', 2),
('Mutton Biryani', 'Premium biryani with soft mutton pieces', 399, 'https://images.unsplash.com/photo-1609501676725-7186f017a4b1?w=500', 'Biryani', 2),
('Veg Biryani', 'Delicious vegetarian biryani', 299, 'https://images.unsplash.com/photo-1631515243349-e0cb75fb8d3a?w=500', 'Biryani', 2);

-- Burger King Foods
INSERT INTO foods (name, description, price, image_url, category, restaurant_id) VALUES
('Whopper Burger', 'Flame-grilled beef burger with fresh toppings', 249, 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=500', 'Burger', 3),
('Chicken Burger', 'Crispy fried chicken burger', 199, 'https://images.unsplash.com/photo-1562547256-5d16f7dcf07f?w=500', 'Burger', 3),
('French Fries', 'Golden crispy fries', 89, 'https://images.unsplash.com/photo-1584353495235-c146b21cf57f?w=500', 'Sides', 3);

-- Green Garden Foods
INSERT INTO foods (name, description, price, image_url, category, restaurant_id) VALUES
('Spinach Salad', 'Fresh spinach with organic vegetables', 249, 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=500', 'Salad', 4),
('Buddha Bowl', 'Healthy grains and vegetables', 279, 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=500', 'Healthy', 4),
('Green Smoothie', 'Organic green smoothie with fruits', 149, 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?w=500', 'Beverages', 4);

-- Dragon Wok Foods
INSERT INTO foods (name, description, price, image_url, category, restaurant_id) VALUES
('Chicken Fried Rice', 'Wok-tossed rice with chicken and veggies', 249, 'https://images.unsplash.com/photo-1612929633738-8fe44f7ec841?w=500', 'Chinese', 5),
('Manchurian Balls', 'Crispy cauliflower balls in tangy sauce', 199, 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=500', 'Starters', 5),
('Spring Rolls', 'Crispy vegetable spring rolls (3 pcs)', 149, 'https://images.unsplash.com/photo-1569718776991-07b2f0ea5c8d?w=500', 'Starters', 5);

-- Seafood Paradise Foods
INSERT INTO foods (name, description, price, image_url, category, restaurant_id) VALUES
('Butter Garlic Prawns', 'Fresh prawns in butter garlic sauce', 499, 'https://images.unsplash.com/photo-1559847844-5315695dadae?w=500', 'Seafood', 6),
('Fish Curry', 'Traditional fish curry with rice', 399, 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=500', 'Seafood', 6),
('Crab Masala', 'Spiced crab with aromatic spices', 549, 'https://images.unsplash.com/photo-1559847844-5315695dadae?w=500', 'Seafood', 6);

-- South Indian Delights Foods
INSERT INTO foods (name, description, price, image_url, category, restaurant_id) VALUES
('Masala Dosa', 'Crispy dosa with spiced potato filling', 179, 'https://images.unsplash.com/photo-1630384060421-cb2a63a20a3e?w=500', 'South Indian', 7),
('Idli Sambar', 'Soft steamed idlis with sambar (3 pcs)', 149, 'https://images.unsplash.com/photo-1630384060421-cb2a63a20a3e?w=500', 'South Indian', 7),
('Uttapam', 'Thick pancake with toppings', 159, 'https://images.unsplash.com/photo-1630384060421-cb2a63a20a3e?w=500', 'South Indian', 7);

-- Dessert Paradise Foods
INSERT INTO foods (name, description, price, image_url, category, restaurant_id) VALUES
('Chocolate Cake', 'Rich chocolate cake with frosting', 249, 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=500', 'Desserts', 8),
('Cheesecake', 'Creamy New York style cheesecake', 299, 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=500', 'Desserts', 8),
('Ice Cream Sundae', 'Vanilla ice cream with toppings', 149, 'https://images.unsplash.com/photo-1563805042-7684c019e157?w=500', 'Desserts', 8);

-- Coffee Corner Foods
INSERT INTO foods (name, description, price, image_url, category, restaurant_id) VALUES
('Cappuccino', 'Rich espresso with steamed milk', 149, 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=500', 'Coffee', 9),
('Cold Brew Coffee', 'Smooth cold brew iced coffee', 129, 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=500', 'Coffee', 9),
('Hot Chocolate', 'Creamy hot chocolate', 119, 'https://images.unsplash.com/photo-1581890320662-b1baf1f1b17e?w=500', 'Beverages', 9);

-- North Indian Restaurant Foods
INSERT INTO foods (name, description, price, image_url, category, restaurant_id) VALUES
('Butter Chicken', 'Tender chicken in creamy butter sauce', 349, 'https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=500', 'North Indian', 10),
('Paneer Tikka Masala', 'Cottage cheese in aromatic masala', 299, 'https://images.unsplash.com/photo-1625947639511-067c5354c3a5?w=500', 'North Indian', 10),
('Garlic Naan', 'Soft bread with butter and garlic', 49, 'https://images.unsplash.com/photo-1601050690597-df0568f70950?w=500', 'Bread', 10);
