import express from 'express';
import { body } from 'express-validator';
import { loginSeller, registerSeller, getDashboard } from '../controllers/sellerController.js';
import { verifyJWT, verifySeller } from '../middleware/auth.js';

const router = express.Router();

router.post(
  '/register',
  body('name').notEmpty(),
  body('email').isEmail(),
  body('password').isLength({ min: 6 }),
  body('mobile').isLength({ min: 10 }),
  registerSeller,
);
router.post('/login', loginSeller);
router.get('/dashboard', verifyJWT, verifySeller, getDashboard);

export default router;
