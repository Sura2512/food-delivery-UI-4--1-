import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { validationResult } from 'express-validator';
import db from '../config/db.js';

const secret = process.env.JWT_SECRET || 'change_this_secret';
const tokenExpiry = '4h';

export const registerSeller = async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }

  const { name, email, mobile, password, restaurantName, restaurantAddress } = req.body;

  try {
    const [existing] = await db.execute('SELECT id FROM sellers WHERE email = ? OR mobile = ?', [email, mobile]);
    if (existing.length > 0) {
      return res.status(409).json({ message: 'Seller already exists' });
    }

    const passwordHash = await bcrypt.hash(password, 10);
    const [result] = await db.execute(
      'INSERT INTO sellers (name, email, mobile, password, restaurant_name, address, status, created_at, updated_at) VALUES (?, ?, ?, ?, ?, ?, ?, NOW(), NOW())',
      [name, email, mobile, passwordHash, restaurantName, restaurantAddress, 'OPEN'],
    );

    const sellerId = result.insertId;
    const token = jwt.sign({ id: sellerId, email, role: 'SELLER' }, secret, { expiresIn: tokenExpiry });
    return res.status(201).json({ id: sellerId, email, role: 'SELLER', token });
  } catch (error) {
    return res.status(500).json({ message: 'Register failed', error: error.message });
  }
};

export const loginSeller = async (req, res) => {
  const { identifier, password } = req.body;
  try {
    const [rows] = await db.execute('SELECT * FROM sellers WHERE email = ? OR mobile = ?', [identifier, identifier]);
    const seller = rows[0];
    if (!seller) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }
    const validPassword = await bcrypt.compare(password, seller.password);
    if (!validPassword) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }
    const token = jwt.sign({ id: seller.id, email: seller.email, role: 'SELLER' }, secret, { expiresIn: tokenExpiry });
    return res.json({ id: seller.id, name: seller.name, email: seller.email, role: 'SELLER', token });
  } catch (error) {
    return res.status(500).json({ message: 'Login failed', error: error.message });
  }
};

export const getDashboard = async (req, res) => {
  try {
    const sellerId = req.user.id;
    const [[orderCount]] = await db.execute(
      'SELECT COUNT(*) AS totalOrders, SUM(total_amount) AS totalRevenue FROM orders WHERE seller_id = ?',
      [sellerId],
    );
    const [[pendingOrders]] = await db.execute('SELECT COUNT(*) AS count FROM orders WHERE seller_id = ? AND status = ?', [sellerId, 'Pending']);
    const [[deliveredOrders]] = await db.execute('SELECT COUNT(*) AS count FROM orders WHERE seller_id = ? AND status = ?', [sellerId, 'Delivered']);
    const [[availableItems]] = await db.execute(
      'SELECT COUNT(*) AS count FROM food_items WHERE restaurant_id IN (SELECT id FROM restaurants WHERE seller_id = ?) AND is_available = 1',
      [sellerId],
    );

    return res.json({
      totalOrders: orderCount.totalOrders || 0,
      totalRevenue: Number(orderCount.totalRevenue || 0),
      pendingOrders: pendingOrders.count || 0,
      deliveredOrders: deliveredOrders.count || 0,
      availableFoodItems: availableItems.count || 0,
    });
  } catch (error) {
    return res.status(500).json({ message: 'Cannot load dashboard', error: error.message });
  }
};
