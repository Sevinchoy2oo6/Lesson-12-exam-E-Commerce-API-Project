import express from 'express';
import {
    getCategories,
    getCategoryById,
    createCategory,
    updateCategory,
    deleteCategory
} from './category.controller';
import { protect } from '../common/auth.middleware';
import { admin } from '../common/admin.middleware';
// import { CategorySchema } from '../common/validation.schemas';

const router = express.Router();

/**
 * @swagger
 * tags:
 * name: Categories
 * description: Kategoriyalar boshqaruvi (Admin)
 */

// ADMIN ROUTES

/**
 * @swagger
 * /categories:
 * get:
 * summary: Barcha kategoriyalarni olish (Admin)
 * tags: [Categories]
 * security:
 * - BearerAuth: []
 * responses:
 * 200: { description: Kategoriyalar ro'yxati }
 * post:
 * summary: Yangi kategoriya yaratish (Admin)
 * tags: [Categories]
 * security:
 * - BearerAuth: []
 * requestBody:
 * required: true
 * content:
 * application/json:
 * schema:
 * type: object
 * required: [name]
 * properties:
 * name: { type: string, example: "Electronics" }
 * description: { type: string }
 * responses:
 * 201: { description: Kategoriya muvaffaqiyatli yaratildi }
 * 400: { description: Validatsiya xatosi }
 */
router.route('/')
    .get(protect, admin, getCategories)
    .post(protect, admin, createCategory);

/**
 * @swagger
 * /categories/{id}:
 * get:
 * summary: Kategoriyani ID bo'yicha olish (Admin)
 * tags: [Categories]
 * security:
 * - BearerAuth: []
 * parameters:
 * - in: path
 * name: id
 * required: true
 * schema: { type: string }
 * description: Kategoriya IDsi
 * responses:
 * 200: { description: Kategoriya obyekti }
 * 404: { description: Kategoriya topilmadi }
 * put:
 * summary: Kategoriyani yangilash (Admin)
 * tags: [Categories]
 * security:
 * - BearerAuth: []
 * parameters:
 * - in: path
 * name: id
 * required: true
 * schema: { type: string }
 * description: Kategoriya IDsi
 * requestBody:
 * content:
 * application/json:
 * schema:
 * type: object
 * properties:
 * name: { type: string, example: "Smartphones" }
 * responses:
 * 200: { description: Kategoriya yangilandi }
 * 404: { description: Kategoriya topilmadi }
 * delete:
 * summary: Kategoriyani o'chirish (Admin)
 * tags: [Categories]
 * security:
 * - BearerAuth: []
 * parameters:
 * - in: path
 * name: id
 * required: true
 * schema: { type: string }
 * description: Kategoriya IDsi
 * responses:
 * 200: { description: Kategoriya o'chirildi }
 * 404: { description: Kategoriya topilmadi }
 */
router.route('/:id')
    .get(protect, admin, getCategoryById)
    .put(protect, admin, updateCategory)
    .delete(protect, admin, deleteCategory);

export default router;