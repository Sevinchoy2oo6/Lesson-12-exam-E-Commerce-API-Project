import express from 'express';
import {
    getBrands,
    getBrandById,
    createBrand,
    updateBrand,
    deleteBrand
} from './brand.controller';
import { protect } from '../common/auth.middleware';
import { admin } from '../common/admin.middleware';
// import { BrandSchema } from '../common/validation.schemas';

const router = express.Router();

/**
 * @swagger
 * tags:
 * name: Brands
 * description: Brendlar boshqaruvi (Admin)
 */

// ADMIN ROUTES

/**
 * @swagger
 * /brands:
 * get:
 * summary: Barcha brendlarni olish (Admin)
 * tags: [Brands]
 * security:
 * - BearerAuth: []
 * responses:
 * 200: { description: Brendlar ro'yxati }
 * post:
 * summary: Yangi brend yaratish (Admin)
 * tags: [Brands]
 * security:
 * - BearerAuth: []
 * requestBody:
 * required: true
 * content:
 * application/json:
 * schema:
 * $ref: '#/components/schemas/BrandInput' 
 * responses:
 * 201: { description: Brend muvaffaqiyatli yaratildi }
 * 400: { description: Validatsiya xatosi }
 */
router.route('/')
    .get(protect, admin, getBrands)
    .post(protect, admin, createBrand);

/**
 * @swagger
 * /brands/{id}:
 * get:
 * summary: Brendni ID bo'yicha olish (Admin)
 * tags: [Brands]
 * security:
 * - BearerAuth: []
 * parameters:
 * - in: path
 * name: id
 * required: true
 * schema: { type: string }
 * description: Brend IDsi
 * responses:
 * 200: { description: Brend obyekti }
 * 404: { description: Brend topilmadi }
 * put:
 * summary: Brendni yangilash (Admin)
 * tags: [Brands]
 * security:
 * - BearerAuth: []
 * parameters:
 * - in: path
 * name: id
 * required: true
 * schema: { type: string }
 * description: Brend IDsi
 * requestBody:
 * content:
 * application/json:
 * schema:
 * $ref: '#/components/schemas/BrandInput' 
 * responses:
 * 200: { description: Brend yangilandi }
 * 404: { description: Brend topilmadi }
 * delete:
 * summary: Brendni o'chirish (Admin)
 * tags: [Brands]
 * security:
 * - BearerAuth: []
 * parameters:
 * - in: path
 * name: id
 * required: true
 * schema: { type: string }
 * description: Brend IDsi
 * responses:
 * 200: { description: Brend o'chirildi }
 * 404: { description: Brend topilmadi }
 */
router.route('/:id')
    .get(protect, admin, getBrandById)
    .put(protect, admin, updateBrand)
    .delete(protect, admin, deleteBrand);

export default router;