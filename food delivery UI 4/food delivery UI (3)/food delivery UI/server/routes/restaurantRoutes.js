import express from 'express';
import { body } from 'express-validator';
import { verifyJWT, verifySeller } from '../middleware/auth.js';
import { createRestaurant, updateRestaurant, getRestaurant } from '../controllers/restaurantController.js';

const router = express.Router();

// Public routes
router.get('/:id', getRestaurant);

// Seller protected routes
router.post(
  '/',
  verifyJWT,
  verifySeller,
  body('name').notEmpty(),
  body('address').notEmpty(),
  createRestaurant,
);
router.put('/:id', verifyJWT, verifySeller, updateRestaurant);

export default router;
