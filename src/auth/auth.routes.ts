import express from 'express';
import {
    registerUser,
    loginUser,
    logoutUser,
    refreshAccessToken
} from './auth.controller';
// import { validate } from '../common/validate.middleware';
// import { RegisterSchema, LoginSchema } from '../common/validation.schemas';

const router = express.Router();

/**
 * @swagger
 * tags:
 * name: Auth
 * description: Foydalanuvchini ro'yxatdan o'tkazish va avtorizatsiya
 */

/**
 * @swagger
 * /auth/register:
 * post:
 * summary: Yangi foydalanuvchini ro'yxatdan o'tkazish (Register)
 * tags: [Auth]
 * requestBody:
 * required: true
 * content:
 * application/json:
 * schema:
 * $ref: '#/components/schemas/RegisterInput' 
 * responses:
 * 201: { description: Muvaffaqiyatli ro'yxatdan o'tish }
 * 400: { description: Validatsiya xatosi }
 */
router.route('/register').post(registerUser); // validate(RegisterSchema), qo'shiladi

/**
 * @swagger
 * /auth/login:
 * post:
 * summary: Foydalanuvchi tizimga kirishi (Login)
 * tags: [Auth]
 * requestBody:
 * required: true
 * content:
 * application/json:
 * schema:
 * $ref: '#/components/schemas/LoginInput' 
 * responses:
 * 200: { description: Muvaffaqiyatli kirish, tokenlar qaytariladi }
 * 401: { description: Noto'g'ri ma'lumotlar }
 */
router.route('/login').post(loginUser); // validate(LoginSchema), qo'shiladi

/**
 * @swagger
 * /auth/logout:
 * post:
 * summary: Tizimdan chiqish (Logout)
 * tags: [Auth]
 * security:
 * - BearerAuth: []
 * responses:
 * 200: { description: Muvaffaqiyatli chiqish }
 */
router.route('/logout').post(logoutUser);

/**
 * @swagger
 * /auth/refresh:
 * post:
 * summary: Access token'ni yangilash (Refresh)
 * tags: [Auth]
 * requestBody:
 * required: true
 * content:
 * application/json:
 * schema:
 * type: object
 * required: [refreshToken]
 * properties:
 * refreshToken: { type: string, description: "Yangilanish uchun Refresh Token" }
 * responses:
 * 200: { description: Yangi Access Token qaytariladi }
 * 401: { description: Token yaroqsiz }
 */
router.route('/refresh').post(refreshAccessToken);

export default router;