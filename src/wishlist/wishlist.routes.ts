import express from 'express';
import {
    getWishlist,
    addToWishlist,
    removeFromWishlist
} from './wishlist.controller';
import { protect } from '../common/auth.middleware';

const router = express.Router();

/**
 * @swagger
 * tags:
 * name: Wishlist
 * description: Istaklar ro'yxati (Sevimlilar)
 */

// PRIVATE ROUTES
/**
 * @swagger
 * /wishlist:
 * get:
 * summary: Istaklar ro'yxatini olish (Private/Auth)
 * tags: [Wishlist]
 * security:
 * - BearerAuth: []
 * responses:
 * 200: { description: Wishlist obyekti }
 * post:
 * summary: Wishlistga mahsulot qo'shish (Private/Auth)
 * tags: [Wishlist]
 * security:
 * - BearerAuth: []
 * requestBody:
 * required: true
 * content:
 * application/json:
 * schema:
 * type: object
 * required: [productId]
 * properties:
 * productId: { type: string, description: "Qo'shilayotgan mahsulot IDsi" }
 * responses:
 * 201: { description: Mahsulot qo'shildi }
 */
router.route('/')
    .get(protect, getWishlist)
    .post(protect, addToWishlist);

/**
 * @swagger
 * /wishlist/{productId}:
 * delete:
 * summary: Wishlistdan mahsulotni o'chirish (Private/Auth)
 * tags: [Wishlist]
 * security:
 * - BearerAuth: []
 * parameters:
 * - in: path
 * name: productId
 * required: true
 * schema: { type: string }
 * description: O'chirilayotgan mahsulot IDsi
 * responses:
 * 200: { description: Mahsulot o'chirildi }
 * 404: { description: Mahsulot topilmadi }
 */
router.route('/:productId').delete(protect, removeFromWishlist);

export default router;