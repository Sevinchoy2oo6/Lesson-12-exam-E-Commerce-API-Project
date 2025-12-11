import express from 'express';
import { addToCart, getCart, removeFromCart } from './cart.controller';
import { protect } from '../common/auth.middleware';

const router = express.Router();

/**
 * @swagger
 * tags:
 * name: Cart
 * description: Savat operatsiyalari (qo'shish, o'chirish, ko'rish)
 */


//cart
/**
 * @swagger
 * /cart:
 * get:
 * summary: Foydalanuvchi savatidagi mahsulotlarni olish
 * tags: [Cart]
 * security:
 * - BearerAuth: []
 * responses:
 * 200: { description: Savat tarkibi muvaffaqiyatli olindi }
 * 401: { description: Autentifikatsiya talab qilinadi }
 */
router.get('/', protect, getCart);

//cart/add
/**
 * @swagger
 * /cart/add:
 * post:
 * summary: Savatga mahsulot qo'shish
 * tags: [Cart]
 * security:
 * - BearerAuth: []
 * requestBody:
 * # required: true // <--- OLIB TASHLANDI
 * content:
 * application/json:
 * schema:
 * type: object
 * required: [productId, quantity]
 * properties:
 * productId: { type: string, example: "60c728e2c7a4d53f88b488e0" }
 * quantity: { type: integer, example: 1 }
 * responses:
 * 200: { description: Savat yangilandi }
 * 400: { description: Validatsiya xatosi yoki etarli mahsulot yo'q }
 */
router.post('/add', protect, addToCart);

//cart/remove/{productId}
/**
 * @swagger
 * /cart/remove/{productId}:
 * delete:
 * summary: Savatdan mahsulotni o'chirish (yoki miqdorini kamaytirish)
 * tags: [Cart]
 * security:
 * - BearerAuth: []
 * parameters:
 * - in: path
 * name: productId
 * required: true
 * schema: { type: string }
 * description: Mahsulot IDsi
 * responses:
 * 200: { description: Mahsulot savatdan olib tashlandi }
 * 404: { description: Mahsulot savatda topilmadi }
 */
router.delete('/remove/:productId', protect, removeFromCart);

export default router;