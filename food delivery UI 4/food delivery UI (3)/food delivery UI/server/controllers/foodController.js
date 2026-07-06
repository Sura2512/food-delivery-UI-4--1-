import db from '../config/db.js';

export const getFoods = async (req, res) => {
  const sellerId = req.user.id;
  try {
    const [rows] = await db.execute(
      'SELECT f.id, f.name, f.description, f.category, f.price, f.image_url, f.is_available, r.name AS restaurant_name FROM food_items f JOIN restaurants r ON f.restaurant_id = r.id WHERE r.seller_id = ?',
      [sellerId],
    );
    return res.json(rows);
  } catch (error) {
    return res.status(500).json({ message: 'Failed to load food items', error: error.message });
  }
};

export const getFoodsByRestaurant = async (req, res) => {
  const restaurantId = req.params.restaurantId;
  try {
    const [rows] = await db.execute(
      'SELECT id, name, description, category, price, image_url, is_available FROM food_items WHERE restaurant_id = ? AND is_available = 1',
      [restaurantId],
    );
    return res.json(rows);
  } catch (error) {
    return res.status(500).json({ message: 'Failed to load menu', error: error.message });
  }
};

export const createFood = async (req, res) => {
  const sellerId = req.user.id;
  const { restaurantId, name, description, category, price, imageUrl, isAvailable } = req.body;

  try {
    const [restaurantRows] = await db.execute('SELECT id FROM restaurants WHERE id = ? AND seller_id = ?', [restaurantId, sellerId]);
    if (!restaurantRows.length) {
      return res.status(404).json({ message: 'Restaurant not found' });
    }

    const [result] = await db.execute(
      'INSERT INTO food_items (restaurant_id, name, description, category, price, image_url, is_available, created_at, updated_at) VALUES (?, ?, ?, ?, ?, ?, ?, NOW(), NOW())',
      [restaurantId, name, description, category, price, imageUrl || '', isAvailable ? 1 : 0],
    );
    return res.status(201).json({ id: result.insertId, message: 'Food item saved' });
  } catch (error) {
    return res.status(500).json({ message: 'Failed to create food item', error: error.message });
  }
};

export const updateFood = async (req, res) => {
  const sellerId = req.user.id;
  const foodId = req.params.id;
  const { name, description, category, price, imageUrl, isAvailable } = req.body;

  try {
    const [result] = await db.execute(
      'UPDATE food_items f JOIN restaurants r ON f.restaurant_id = r.id SET f.name = ?, f.description = ?, f.category = ?, f.price = ?, f.image_url = ?, f.is_available = ?, f.updated_at = NOW() WHERE f.id = ? AND r.seller_id = ?',
      [name, description, category, price, imageUrl || '', isAvailable ? 1 : 0, foodId, sellerId],
    );
    if (result.affectedRows === 0) {
      return res.status(404).json({ message: 'Food item not found or no permission' });
    }
    return res.json({ message: 'Food item updated' });
  } catch (error) {
    return res.status(500).json({ message: 'Failed to update food', error: error.message });
  }
};

export const deleteFood = async (req, res) => {
  const sellerId = req.user.id;
  const foodId = req.params.id;
  try {
    const [result] = await db.execute(
      'DELETE f FROM food_items f JOIN restaurants r ON f.restaurant_id = r.id WHERE f.id = ? AND r.seller_id = ?',
      [foodId, sellerId],
    );
    if (result.affectedRows === 0) {
      return res.status(404).json({ message: 'Food item not found or no permission' });
    }
    return res.json({ message: 'Food item deleted' });
  } catch (error) {
    return res.status(500).json({ message: 'Failed to delete food', error: error.message });
  }
};
