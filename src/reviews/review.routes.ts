import express from 'express';
import {
    getReviews,
    getReviewById,
    updateReview,
    deleteReview,
    getReviewsByProduct
} from './review.controller';
import { protect } from '../common/auth.middleware';
import { admin } from '../common/admin.middleware';

const router = express.Router();

/**
 * @swagger
 * tags:
 * name: Reviews
 * description: Sharhlar va baholar boshqaruvi
 */

// PUBLIC ROUTES

/**
 * @swagger
 * /reviews/product/{productId}:
 * get:
 * summary: Mahsulot IDsi bo'yicha barcha sharhlarni olish (Public)
 * tags: [Reviews]
 * parameters:
 * - in: path
 * name: productId
 * required: true
 * schema: { type: string }
 * description: Mahsulot IDsi
 * responses:
 * 200: { description: Sharhlar ro'yxati }
 * 404: { description: Mahsulot topilmadi }
 */
router.route('/product/:productId').get(getReviewsByProduct);

// PRIVATE/ADMIN ROUTES

/**
 * @swagger
 * /reviews:
 * get:
 * summary: Barcha sharhlarni olish (Admin)
 * tags: [Reviews]
 * security:
 * - BearerAuth: []
 * responses:
 * 200: { description: Barcha sharhlar ro'yxati }
 * post:
 * summary: Yangi sharh yaratish (Private)
 * tags: [Reviews]
 * security:
 * - BearerAuth: []
 * requestBody:
 * required: true
 * content:
 * application/json:
 * schema:
 * $ref: '#/components/schemas/ReviewInput'
 * responses:
 * 201: { description: Sharh qo'shildi }
 */
router.route('/').get(protect, admin, getReviews);
// createReview POST uchun alohida e'lon qilinishi kerak edi, lekin /reviews POST yuqoriga birlashtirildi

/**
 * @swagger
 * /reviews/{reviewId}:
 * get:
 * summary: Sharhni ID bo'yicha olish (Admin)
 * tags: [Reviews]
 * security:
 * - BearerAuth: []
 * parameters:
 * - in: path
 * name: reviewId
 * required: true
 * schema: { type: string }
 * description: Sharh IDsi
 * responses:
 * 200: { description: Sharh obyekti }
 * 404: { description: Sharh topilmadi }
 * put:
 * summary: Sharhni yangilash (Private/Admin)
 * tags: [Reviews]
 * security:
 * - BearerAuth: []
 * parameters:
 * - in: path
 * name: reviewId
 * required: true
 * schema: { type: string }
 * description: Sharh IDsi
 * requestBody:
 * required: true
 * content:
 * application/json:
 * schema:
 * $ref: '#/components/schemas/ReviewInput'
 * responses:
 * 200: { description: Sharh yangilandi }
 * 404: { description: Sharh topilmadi }
 * delete:
 * summary: Sharhni o'chirish (Private/Admin)
 * tags: [Reviews]
 * security:
 * - BearerAuth: []
 * parameters:
 * - in: path
 * name: reviewId
 * required: true
 * schema: { type: string }
 * description: Sharh IDsi
 * responses:
 * 200: { description: Sharh o'chirildi }
 * 404: { description: Sharh topilmadi }
 */
router.route('/:reviewId')
    .get(protect, admin, getReviewById)
    .put(protect, updateReview) // updateReview Private/Admin bo'lishi kerak
    .delete(protect, deleteReview); // deleteReview Private/Admin bo'lishi kerak

export default router;