import express from 'express';
import {
    getUserProfile,
    updateUserProfile,
    updateUserPassword,
    addUserAddress,
    deleteUserAddress,
    getAllUsers,
    getUserById,
    updateUser,
    deleteUser
} from './user.controller';
import { protect } from '../common/auth.middleware';
import { admin } from '../common/admin.middleware';

const router = express.Router();

/**
 * @swagger
 * tags:
 * name: Users
 * description: Foydalanuvchi ma'lumotlari va profili
 */

// PRIVATE ROUTES (Profile, Password, Address)

/**
 * @swagger
 * /users/profile:
 * get:
 * summary: Foydalanuvchi profilini olish (Private/Auth)
 * tags: [Users]
 * security:
 * - BearerAuth: []
 * responses:
 * 200: { description: Foydalanuvchi obyekti }
 * put:
 * summary: Profil ma'lumotlarini yangilash (Private/Auth)
 * tags: [Users]
 * security:
 * - BearerAuth: []
 * requestBody:
 * content:
 * application/json:
 * schema:
 * $ref: '#/components/schemas/UserInput'
 * responses:
 * 200: { description: Profil yangilandi }
 */
router.route('/profile')
    .get(protect, getUserProfile)
    .put(protect, updateUserProfile);

/**
 * @swagger
 * /users/password:
 * put:
 * summary: Parolni yangilash (Private/Auth)
 * tags: [Users]
 * security:
 * - BearerAuth: []
 * requestBody:
 * required: true
 * content:
 * application/json:
 * schema:
 * type: object
 * required: [oldPassword, newPassword]
 * properties:
 * oldPassword: { type: string }
 * newPassword: { type: string }
 * responses:
 * 200: { description: Parol yangilandi }
 * 400: { description: Eskirgan parol noto'g'ri }
 */
router.route('/password').put(protect, updateUserPassword);

/**
 * @swagger
 * /users/address:
 * post:
 * summary: Foydalanuvchi manzili qo'shish (Private/Auth)
 * tags: [Users]
 * security:
 * - BearerAuth: []
 * requestBody:
 * required: true
 * content:
 * application/json:
 * schema:
 * $ref: '#/components/schemas/ShippingAddressInput' # Agar mavjud bo'lsa
 * responses:
 * 201: { description: Manzil qo'shildi }
 */
router.route('/address').post(protect, addUserAddress);

/**
 * @swagger
 * /users/address/{addressId}:
 * delete:
 * summary: Foydalanuvchi manzilini o'chirish (Private/Auth)
 * tags: [Users]
 * security:
 * - BearerAuth: []
 * parameters:
 * - in: path
 * name: addressId
 * required: true
 * schema: { type: string }
 * description: O'chirilayotgan manzil IDsi
 * responses:
 * 200: { description: Manzil o'chirildi }
 * 404: { description: Manzil topilmadi }
 */
router.route('/address/:addressId').delete(protect, deleteUserAddress);

// ADMIN ROUTES

/**
 * @swagger
 * /users:
 * get:
 * summary: Barcha foydalanuvchilarni olish (Admin)
 * tags: [Users]
 * security:
 * - BearerAuth: []
 * responses:
 * 200: { description: Foydalanuvchilar ro'yxati }
 */
router.route('/').get(protect, admin, getAllUsers);

/**
 * @swagger
 * /users/{id}:
 * get:
 * summary: Foydalanuvchini ID bo'yicha olish (Admin)
 * tags: [Users]
 * security:
 * - BearerAuth: []
 * parameters:
 * - in: path
 * name: id
 * required: true
 * schema: { type: string }
 * description: Foydalanuvchi IDsi
 * responses:
 * 200: { description: Foydalanuvchi obyekti }
 * 404: { description: Foydalanuvchi topilmadi }
 * put:
 * summary: Foydalanuvchi ma'lumotlarini yangilash (Admin)
 * tags: [Users]
 * security:
 * - BearerAuth: []
 * parameters:
 * - in: path
 * name: id
 * required: true
 * schema: { type: string }
 * description: Foydalanuvchi IDsi
 * requestBody:
 * content:
 * application/json:
 * schema:
 * $ref: '#/components/schemas/UserInput'
 * responses:
 * 200: { description: Foydalanuvchi yangilandi }
 * delete:
 * summary: Foydalanuvchini o'chirish (Admin)
 * tags: [Users]
 * security:
 * - BearerAuth: []
 * parameters:
 * - in: path
 * name: id
 * required: true
 * schema: { type: string }
 * description: Foydalanuvchi IDsi
 * responses:
 * 200: { description: Foydalanuvchi o'chirildi }
 */
router.route('/:id')
    .get(protect, admin, getUserById)
    .put(protect, admin, updateUser)
    .delete(protect, admin, deleteUser);

export default router;