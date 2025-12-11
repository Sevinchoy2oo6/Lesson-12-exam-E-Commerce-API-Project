import { Request, Response } from 'express';
import asyncHandler from '../utils/asyncHandler';
import { WishlistService } from './wishlist.service';
import { WishlistProductDto } from './wishlist.dto';
import { IUser } from '../types/user.interface';

const wishlistService = new WishlistService();

//GET /api/v1/wishlist
//Istaklar ro'yxatini olish (Private Route)

export const getWishlist = asyncHandler(async (req: Request, res: Response) => {
    const userId = (req.user as IUser)._id.toString();

    const wishlist = await wishlistService.getOrCreateWishlist(userId);

    res.status(200).json({
        success: true,
        count: wishlist.items.length,
        data: wishlist,
    });
});

//POST /api/v1/wishlist (Routes talabiga binoan nomi o'zgartirildi)
//Ro'yxatga mahsulot qo'shish (Private Route)

export const addToWishlist = asyncHandler(async (req: Request, res: Response) => {
    const data: WishlistProductDto = req.body;
    const userId = (req.user as IUser)._id.toString();

    // Servise funksiyasi addItemToWishlist kabi bo'lishi kerak
    const updatedWishlist = await wishlistService.addItemToWishlist(userId, data);

    res.status(200).json({
        success: true,
        message: 'Product added to wishlist.',
        data: updatedWishlist,
    });
});

//DELETE /api/v1/wishlist/:productId (Routes talabiga binoan nomi o'zgartirildi)
//Ro'yxatdan mahsulotni olib tashlash (Private Route)

export const removeFromWishlist = asyncHandler(async (req: Request, res: Response) => {
    const productId = req.params.productId;
    const userId = (req.user as IUser)._id.toString();

    // Servise funksiyasi removeItemFromWishlist kabi bo'lishi kerak
    const updatedWishlist = await wishlistService.removeItemFromWishlist(userId, productId);

    res.status(200).json({
        success: true,
        message: 'Product removed from wishlist.',
        data: updatedWishlist,
    });
});