import express from 'express';
import { body } from 'express-validator';
import { verifyJWT, verifySeller } from '../middleware/auth.js';
import { createFood, getFoods, updateFood, deleteFood, getFoodsByRestaurant } from '../controllers/foodController.js';

const router = express.Router();

// Public routes
router.get('/restaurant/:restaurantId', getFoodsByRestaurant);

// Seller protected routes
router.get('/', verifyJWT, verifySeller, getFoods);
router.post(
  '/',
  verifyJWT,
  verifySeller,
  body('name').notEmpty(),
  body('price').isFloat({ gt: 0 }),
  createFood,
);
router.put('/:id', verifyJWT, verifySeller, updateFood);
router.delete('/:id', verifyJWT, verifySeller, deleteFood);

export default router;
