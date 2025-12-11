import express from 'express';
import {
    getPromoCodes,
    getPromoCodeById,
    createPromoCode,
    updatePromoCode,
    deletePromoCode,
    validatePromoCode
} from './promo.controller';

import { protect } from '../common/auth.middleware';
import { admin } from '../common/admin.middleware';

const router = express.Router();

/**
 * @swagger
 * tags:
 * name: Promo
 * description: Promo kodlar boshqaruvi
 */

// PUBLIC/PRIVATE ROUTES

/**
 * @swagger
 * /promo/validate:
 * post:
 * summary: Promo kodni tekshirish (Public/Private)
 * tags: [Promo]
 * requestBody:
 * required: true
 * content:
 * application/json:
 * schema:
 * type: object
 * required: [code]
 * properties:
 * code: { type: string, description: "Tekshirilayotgan promo kod" }
 * responses:
 * 200: { description: Promo kod amal qiladi }
 * 400: { description: Promo kod noto'g'ri yoki muddati o'tgan }
 */
router.route('/validate').post(validatePromoCode);

// ADMIN ROUTES

/**
 * @swagger
 * /promo:
 * get:
 * summary: Barcha promo kodlarni olish (Admin)
 * tags: [Promo]
 * security:
 * - BearerAuth: []
 * responses:
 * 200: { description: Promo kodlar ro'yxati }
 * post:
 * summary: Yangi promo kod yaratish (Admin)
 * tags: [Promo]
 * security:
 * - BearerAuth: []
 * requestBody:
 * required: true
 * content:
 * application/json:
 * schema:
 * $ref: '#/components/schemas/PromoInput' 
 * responses:
 * 201: { description: Promo kod yaratildi }
 */
router.route('/')
    .get(protect, admin, getPromoCodes)
    .post(protect, admin, createPromoCode);

/**
 * @swagger
 * /promo/{id}:
 * get:
 * summary: Promo kodni ID bo'yicha olish (Admin)
 * tags: [Promo]
 * security:
 * - BearerAuth: []
 * parameters:
 * - in: path
 * name: id
 * required: true
 * schema: { type: string }
 * description: Promo kod IDsi
 * responses:
 * 200: { description: Promo kod obyekti }
 * put:
 * summary: Promo kodni yangilash (Admin)
 * tags: [Promo]
 * security:
 * - BearerAuth: []
 * parameters:
 * - in: path
 * name: id
 * required: true
 * schema: { type: string }
 * description: Promo kod IDsi
 * requestBody:
 * content:
 * application/json:
 * schema:
 * $ref: '#/components/schemas/PromoInput'
 * responses:
 * 200: { description: Promo kod yangilandi }
 * delete:
 * summary: Promo kodni o'chirish (Admin)
 * tags: [Promo]
 * security:
 * - BearerAuth: []
 * parameters:
 * - in: path
 * name: id
 * required: true
 * schema: { type: string }
 * description: Promo kod IDsi
 * responses:
 * 200: { description: Promo kod o'chirildi }
 */
router.route('/:id')
    .get(protect, admin, getPromoCodeById)
    .put(protect, admin, updatePromoCode)
    .delete(protect, admin, deletePromoCode);

export default router;