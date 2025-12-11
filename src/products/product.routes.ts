import express from 'express';
import {
    getProducts,
    getProductById,
    createProduct,
    updateProduct,
    deleteProduct
} from './product.controller';
import { protect } from '../common/auth.middleware';
import { admin } from '../common/admin.middleware';

const router = express.Router();

/**
 * @swagger
 * tags:
 * name: Products
 * description: Mahsulotlar (Tovar) boshqaruvi
 */

// PUBLIC/ADMIN ROUTES (Asosiy /products marshruti)

/**
 * @swagger
 * /products:
 * get:
 * summary: Barcha mahsulotlarni olish (Public)
 * tags: [Products]
 * parameters:
 * - in: query
 * name: keyword
 * schema: { type: string }
 * description: Mahsulot nomi bo'yicha qidiruv
 * - in: query
 * name: category
 * schema: { type: string }
 * description: Kategoriya IDsi bo'yicha filter
 * responses:
 * 200: { description: Mahsulotlar ro'yxati }
 * post:
 * summary: Yangi mahsulot yaratish (Admin)
 * tags: [Products]
 * security:
 * - BearerAuth: []
 * requestBody:
 * required: true
 * content:
 * application/json:
 * schema:
 * $ref: '#/components/schemas/ProductInput' # Mavjud bo'lishi kerak
 * responses:
 * 201: { description: Mahsulot muvaffaqiyatli yaratildi }
 * 400: { description: Validatsiya xatosi }
 */
router.route('/')
    .get(getProducts) // Public
    .post(protect, admin, createProduct); // Admin

// PUBLIC/ADMIN ROUTES (Bitta mahsulot)

/**
 * @swagger
 * /products/{id}:
 * get:
 * summary: Mahsulotni ID bo'yicha olish (Public)
 * tags: [Products]
 * parameters:
 * - in: path
 * name: id
 * required: true
 * schema: { type: string }
 * description: Mahsulot IDsi
 * responses:
 * 200: { description: Mahsulot obyekti }
 * 404: { description: Mahsulot topilmadi }
 * put:
 * summary: Mahsulotni yangilash (Admin)
 * tags: [Products]
 * security:
 * - BearerAuth: []
 * parameters:
 * - in: path
 * name: id
 * required: true
 * schema: { type: string }
 * description: Mahsulot IDsi
 * requestBody:
 * content:
 * application/json:
 * schema:
 * $ref: '#/components/schemas/ProductInput'
 * responses:
 * 200: { description: Mahsulot yangilandi }
 * 404: { description: Mahsulot topilmadi }
 * delete:
 * summary: Mahsulotni o'chirish (Admin)
 * tags: [Products]
 * security:
 * - BearerAuth: []
 * parameters:
 * - in: path
 * name: id
 * required: true
 * schema: { type: string }
 * description: Mahsulot IDsi
 * responses:
 * 200: { description: Mahsulot o'chirildi }
 * 404: { description: Mahsulot topilmadi }
 */
router.route('/:id')
    .get(getProductById) // Public
    .put(protect, admin, updateProduct) // Admin
    .delete(protect, admin, deleteProduct); // Admin

// REVIEW ROUTE (Mahsulotga sharh qo'shish)

/**
 * @swagger
 * /products/{id}/reviews:
 * post:
 * summary: Mahsulotga sharh va baho qo'shish (Private/Auth)
 * tags: [Products, Reviews]
 * security:
 * - BearerAuth: []
 * parameters:
 * - in: path
 * name: id
 * required: true
 * schema: { type: string }
 * description: Sharh qo'shilayotgan mahsulot IDsi
 * requestBody:
 * required: true
 * content:
 * application/json:
 * schema:
 * $ref: '#/components/schemas/ReviewInput'
 * responses:
 * 201: { description: Sharh muvaffaqiyatli qo'shildi }
 * 400: { description: Validatsiya xatosi / Sharh allaqachon mavjud }
 */
// createProductReview controller ishlatilganini taxmin qilamiz
router.route('/:id/reviews')
    .post(protect, (req, res) => res.send('Create Review Endpoint')); // Placeholder

export default router;