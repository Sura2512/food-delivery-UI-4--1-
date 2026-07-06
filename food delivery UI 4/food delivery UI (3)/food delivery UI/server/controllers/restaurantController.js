import db from '../config/db.js';

export const createRestaurant = async (req, res) => {
  const sellerId = req.user.id;
  const { name, description, address, contactNumber, cuisineType, openingTime, closingTime, logoUrl, isOpen, isAvailable } = req.body;

  try {
    const [result] = await db.execute(
      'INSERT INTO restaurants (seller_id, name, description, address, contact_number, cuisine_type, opening_time, closing_time, logo_url, is_open, is_available, created_at, updated_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, NOW(), NOW())',
      [sellerId, name, description, address, contactNumber, cuisineType, openingTime, closingTime, logoUrl || '', isOpen ? 1 : 0, isAvailable ? 1 : 0],
    );

    return res.status(201).json({ id: result.insertId, message: 'Restaurant created' });
  } catch (error) {
    return res.status(500).json({ message: 'Failed to create restaurant', error: error.message });
  }
};

export const getRestaurant = async (req, res) => {
  const restaurantId = req.params.id;
  try {
    const [rows] = await db.execute('SELECT * FROM restaurants WHERE id = ?', [restaurantId]);
    if (!rows.length) {
      return res.status(404).json({ message: 'Restaurant not found' });
    }
    return res.json(rows[0]);
  } catch (error) {
    return res.status(500).json({ message: 'Failed to fetch restaurant', error: error.message });
  }
};

export const updateRestaurant = async (req, res) => {
  const sellerId = req.user.id;
  const restaurantId = req.params.id;
  const { name, description, address, contactNumber, cuisineType, openingTime, closingTime, logoUrl, isOpen, isAvailable } = req.body;

  try {
    const [result] = await db.execute(
      'UPDATE restaurants SET name = ?, description = ?, address = ?, contact_number = ?, cuisine_type = ?, opening_time = ?, closing_time = ?, logo_url = ?, is_open = ?, is_available = ?, updated_at = NOW() WHERE id = ? AND seller_id = ?',
      [name, description, address, contactNumber, cuisineType, openingTime, closingTime, logoUrl || '', isOpen ? 1 : 0, isAvailable ? 1 : 0, restaurantId, sellerId],
    );
    if (result.affectedRows === 0) {
      return res.status(404).json({ message: 'Restaurant not found or no permission' });
    }
    return res.json({ message: 'Restaurant updated' });
  } catch (error) {
    return res.status(500).json({ message: 'Update failed', error: error.message });
  }
};
