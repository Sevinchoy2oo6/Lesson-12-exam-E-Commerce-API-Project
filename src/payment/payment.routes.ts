import express from 'express';
import { createPaymentIntent } from './payment.controller';
import { protect } from '../common/auth.middleware';

const router = express.Router();

/**
 * @swagger
 * tags:
 * name: Payment
 * description: To'lov tizimlari bilan integratsiya
 */

/**
 * @swagger
 * /payment/intent/{orderId}:
 * post:
 * summary: To'lov (Stripe) niyatini yaratish
 * tags: [Payment]
 * security:
 * - BearerAuth: []
 * parameters:
 * - in: path
 * name: orderId
 * required: true
 * schema: { type: string }
 * description: Buyurtma IDsi
 * responses:
 * 200:
 * description: To'lov maqsadi muvaffaqiyatli yaratildi
 * content:
 * application/json:
 * schema:
 * type: object
 * properties:
 * clientSecret: { type: string, description: "Stripe tomonidan yaratilgan Client Secret" }
 * 404: { description: Buyurtma topilmadi }
 */
router.post('/intent/:orderId', protect, createPaymentIntent);

export default router;