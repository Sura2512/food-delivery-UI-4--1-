import express from 'express';
import { verifyJWT, verifySeller } from '../middleware/auth.js';
import { getOrders, updateOrderStatus, createOrder } from '../controllers/orderController.js';

const router = express.Router();

// Public/Buyer route to create order (authenticated)
router.post('/', verifyJWT, createOrder);

// Seller routes
router.get('/', verifyJWT, verifySeller, getOrders);
router.patch('/:id/status', verifyJWT, verifySeller, updateOrderStatus);

export default router;
