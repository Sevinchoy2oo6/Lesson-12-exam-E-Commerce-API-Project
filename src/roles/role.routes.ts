import express from 'express';
import {
    getRoles,
    getRoleById,
    createRole,
    updateRole,
    deleteRole
} from './role.controller';
import { protect } from '../common/auth.middleware';
import { admin } from '../common/admin.middleware';
// import { RoleSchema } from '../common/validation.schemas';

const router = express.Router();

/**
 * @swagger
 * tags:
 * name: Roles
 * description: Foydalanuvchi rollarini boshqarish (Admin)
 */

// ADMIN ROUTES
-
    /**
     * @swagger
     * /roles:
     * get:
     * summary: Barcha rollarni olish (Admin)
     * tags: [Roles]
     * security:
     * - BearerAuth: []
     * responses:
     * 200: { description: Rollar ro'yxati }
     * * post:
     * summary: Yangi rol yaratish (Admin)
     * tags: [Roles]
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
     * name: { type: string, example: "manager", description: "Rol nomi" }
     * responses:
     * 201: { description: Rol muvaffaqiyatli yaratildi }
     * 400: { description: Validatsiya xatosi }
     */
    router.route('/')
        .get(protect, admin, getRoles)
        .post(protect, admin, createRole);

/**
 * @swagger
 * /roles/{id}:
 * get:
 * summary: Rolni ID bo'yicha olish (Admin)
 * tags: [Roles]
 * security:
 * - BearerAuth: []
 * parameters:
 * - in: path
 * name: id
 * required: true
 * schema: { type: string }
 * description: Rol IDsi
 * responses:
 * 200: { description: Rol obyekti }
 * 404: { description: Rol topilmadi }
 * * put:
 * summary: Rolni yangilash (Admin)
 * tags: [Roles]
 * security:
 * - BearerAuth: []
 * parameters:
 * - in: path
 * name: id
 * required: true
 * schema: { type: string }
 * description: Rol IDsi
 * requestBody:
 * content:
 * application/json:
 * schema:
 * type: object
 * properties:
 * name: { type: string, example: "support" }
 * responses:
 * 200: { description: Rol yangilandi }
 * 404: { description: Rol topilmadi }
 * * delete:
 * summary: Rolni o'chirish (Admin)
 * tags: [Roles]
 * security:
 * - BearerAuth: []
 * parameters:
 * - in: path
 * name: id
 * required: true
 * schema: { type: string }
 * description: Rol IDsi
 * responses:
 * 200: { description: Rol o'chirildi }
 * 404: { description: Rol topilmadi }
 */
router.route('/:id')
    .get(protect, admin, getRoleById)
    .put(protect, admin, updateRole)
    .delete(protect, admin, deleteRole);

export default router;