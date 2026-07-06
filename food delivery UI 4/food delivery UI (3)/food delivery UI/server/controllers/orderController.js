import db from '../config/db.js';

export const getOrders = async (req, res) => {
  const sellerId = req.user.id;
  try {
    const [rows] = await db.execute(
      'SELECT o.id, o.order_number, o.customer_name, o.total_amount, o.status, o.created_at FROM orders o WHERE o.seller_id = ? ORDER BY o.created_at DESC',
      [sellerId],
    );
    return res.json(rows);
  } catch (error) {
    return res.status(500).json({ message: 'Failed to fetch orders', error: error.message });
  }
};

export const createOrder = async (req, res) => {
  const { customerName, totalPrice, paymentMethod, status, items } = req.body;
  
  if (!items || items.length === 0) {
    return res.status(400).json({ message: 'Cart is empty' });
  }

  // Use the first item's restaurant/seller info for the whole order
  // In a real app, you might split orders or validate all items belong to same restaurant
  const firstItem = items[0];
  
  try {
    // Get restaurant and seller info from the food item
    const [foodRows] = await db.execute(
      'SELECT restaurant_id FROM food_items WHERE id = ?',
      [firstItem.food.id]
    );

    if (foodRows.length === 0) {
      return res.status(404).json({ message: 'Food item not found' });
    }

    const restaurantId = foodRows[0].restaurant_id;

    const [restaurantRows] = await db.execute(
      'SELECT seller_id FROM restaurants WHERE id = ?',
      [restaurantId]
    );

    if (restaurantRows.length === 0) {
      return res.status(404).json({ message: 'Restaurant not found' });
    }

    const sellerId = restaurantRows[0].seller_id;
    const orderNumber = `ORD-${Date.now()}-${Math.floor(Math.random() * 1000)}`;

    const [result] = await db.execute(
      'INSERT INTO orders (order_number, seller_id, restaurant_id, customer_name, delivery_address, total_amount, status, payment_method, created_at, updated_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, NOW(), NOW())',
      [orderNumber, sellerId, restaurantId, customerName, 'Address placeholder', totalPrice, 'Pending', paymentMethod]
    );

    const orderId = result.insertId;

    // Insert order items
    for (const item of items) {
      await db.execute(
        'INSERT INTO order_items (order_id, food_item_id, quantity, item_price) VALUES (?, ?, ?, ?)',
        [orderId, item.food.id, item.quantity, item.price]
      );
    }

    return res.status(201).json({ 
      id: orderId, 
      order_number: orderNumber,
      message: 'Order placed successfully' 
    });
  } catch (error) {
    console.error('Create order error:', error);
    return res.status(500).json({ message: 'Failed to place order', error: error.message });
  }
};

export const updateOrderStatus = async (req, res) => {
  const sellerId = req.user.id;
  const orderId = req.params.id;
  const { status } = req.body;
  const allowed = ['Pending', 'Accepted', 'Delivered', 'Cancelled'];

  if (!allowed.includes(status)) {
    return res.status(400).json({ message: 'Invalid status value' });
  }

  try {
    const [result] = await db.execute(
      'UPDATE orders SET status = ?, updated_at = NOW() WHERE id = ? AND seller_id = ?',
      [status, orderId, sellerId],
    );
    if (result.affectedRows === 0) {
      return res.status(404).json({ message: 'Order not found or no permission' });
    }
    return res.json({ message: 'Order status updated' });
  } catch (error) {
    return res.status(500).json({ message: 'Failed to update order', error: error.message });
  }
};
