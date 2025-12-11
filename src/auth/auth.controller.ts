import { Request, Response } from 'express';
import asyncHandler from '../utils/asyncHandler';
import { AuthService } from './auth.service';
import { RegisterUserDto, LoginUserDto } from './auth.dto';

const authService = new AuthService();

//Register User
export const registerUser = asyncHandler(async (req: Request, res: Response) => {
    const data: RegisterUserDto = req.body;

    const authResponse = await authService.register(data);

    // 201 Created status
    res.status(201).json({
        success: true,
        message: 'User registered successfully.',
        data: authResponse
    });
});

// Login User 
export const loginUser = asyncHandler(async (req: Request, res: Response) => {
    const data: LoginUserDto = req.body;

    const authResponse = await authService.login(data);

    // 200 OK status
    res.status(200).json({
        success: true,
        message: 'Logged in successfully.',
        data: authResponse
    });
});

// Logout User
export const logoutUser = asyncHandler(async (req: Request, res: Response) => {
    // Agar authService.logout funksiyasi mavjud bo'lsa, uni ishlatish
    // await authService.logout(req.user.refreshToken); 

    // Serverdan chiqish uchun xabarni qaytarish
    res.status(200).json({
        success: true,
        message: 'Logged out successfully.'
    });
});

// Refresh Token
export const refreshAccessToken = asyncHandler(async (req: Request, res: Response) => {
    const refreshToken = req.body.refreshToken;

    // Yangi tokenlarni olish uchun authService.refresh chaqirilishi kerak
    // const newTokens = await authService.refresh(refreshToken); 

    res.status(200).json({
        success: true,
        message: 'Token refreshed successfully.',
        // data: newTokens 
    });
});