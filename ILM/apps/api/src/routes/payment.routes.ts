import { Router } from 'express';
import express from 'express';
import { auth } from '../middleware/auth.js';
import * as c from '../controllers/payment.controller.js';
export const paymentRoutes = Router();
paymentRoutes.post('/checkout/:bookId', auth, c.checkout);
paymentRoutes.post('/stripe/webhook', express.raw({ type: 'application/json' }), c.webhook);
