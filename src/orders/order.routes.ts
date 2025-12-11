import express from 'express';
import {
    getOrders,
    getOrderById,
    createOrder,
    updateOrderToPaid,
    updateOrderToDelivered,
    getMyOrders
} from './order.controller';
import { protect } from '../common/auth.middleware';
import { admin } from '../common/admin.middleware';
import { validate } from '../common/validation.middleware';
import { CreateOrderSchema } from '../common/validation.schemas';

const router = express.Router();

// PRIVATE ROUTES (Foydalanuvchi buyurtmalari)

/**
 * @swagger
 * tags:
 * name: Orders
 * description: Buyurtmalar (Zakazlar) boshqaruvi
 */

/**
 * @swagger
 * /orders:
 * post:
 * summary: Yangi buyurtma yaratish (Private/Auth)
 * tags: [Orders]
 * security:
 * - BearerAuth: []
 * requestBody:
 * required: true
 * content:
 * application/json:
 * schema:
 * $ref: '#/components/schemas/OrderInput' 
 * responses:
 * 201: { description: Buyurtma muvaffaqiyatli yaratildi }
 * 400: { description: Validatsiya xatosi }
 */
router.route('/')
    .post(protect, validate(CreateOrderSchema), createOrder);


/**
 * @swagger
 * /orders/my:
 * get:
 * summary: Foydalanuvchining barcha buyurtmalarini olish (Private/Auth)
 * tags: [Orders]
 * security:
 * - BearerAuth: []
 * responses:
 * 200: { description: Foydalanuvchining buyurtmalar ro'yxati }
 */
router.route('/my').get(protect, getMyOrders); // Yangi Route qo'shildi!

/**
 * @swagger
 * /orders/{id}:
 * get:
 * summary: Buyurtmani ID bo'yicha olish (Private/Auth)
 * tags: [Orders]
 * security:
 * - BearerAuth: []
 * parameters:
 * - in: path
 * name: id
 * required: true
 * schema: { type: string }
 * description: Buyurtma IDsi
 * responses:
 * 200: { description: Buyurtma obyekti }
 * 404: { description: Buyurtma topilmadi }
 */
router.route('/:id').get(protect, getOrderById);

/**
 * @swagger
 * /orders/{id}/pay:
 * put:
 * summary: Buyurtmani to'langan deb belgilash (Private/Auth)
 * tags: [Orders]
 * security:
 * - BearerAuth: []
 * parameters:
 * - in: path
 * name: id
 * required: true
 * schema: { type: string }
 * description: Buyurtma IDsi
 * requestBody:
 * required: true
 * content:
 * application/json:
 * schema:
 * type: object
 * required: 
 * - id
 * - status
 * - update_time
 * - email_address
 * properties:
 * id: { type: string, example: "PAYPAL_TXN_ID_123", description: "To'lov IDsi" }
 * status: { type: string, example: "COMPLETED", description: "To'lov statusi" }
 * update_time: { type: string, format: date-time }
 * email_address: { type: string, format: email }
 * responses:
 * 200: { description: Buyurtma to'landi deb belgilandi }
 * 404: { description: Buyurtma topilmadi }
 */
router.route('/:id/pay').put(protect, updateOrderToPaid);

// ADMIN ROUTES

/**
 * @swagger
 * /orders:
 * get:
 * summary: Barcha buyurtmalarni olish (Admin)
 * tags: [Orders]
 * security:
 * - BearerAuth: []
 * responses:
 * 200: { description: Buyurtmalar ro'yxati }
 */
router.route('/')
    .get(protect, admin, getOrders);

/**
 * @swagger
 * /orders/{id}/deliver:
 * put:
 * summary: Buyurtmani yetkazilgan deb belgilash (Admin)
 * tags: [Orders]
 * security:
 * - BearerAuth: []
 * parameters:
 * - in: path
 * name: id
 * required: true
 * schema: { type: string }
 * description: Buyurtma IDsi
 * responses:
 * 200: { description: Buyurtma yetkazildi deb belgilandi }
 * 404: { description: Buyurtma topilmadi }
 */
router.route('/:id/deliver').put(protect, admin, updateOrderToDelivered);

export default router;