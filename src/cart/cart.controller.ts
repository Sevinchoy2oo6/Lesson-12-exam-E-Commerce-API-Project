import { Request, Response } from 'express';
import asyncHandler from '../utils/asyncHandler';
import { CartService } from './cart.service';
import { AddToCartDto } from './cart.dto';
import { IUser } from '../types/user.interface';

const cartService = new CartService();

// GET /api/v1/cart. Savatni olish yoki yaratish (Private Route)
export const getCart = asyncHandler(async (req: Request, res: Response) => {
    const userId = (req.user as IUser)._id.toString();

    const cart = await cartService.getOrCreateCart(userId);

    res.status(200).json({
        success: true,
        data: cart,
    });
});

// POST /api/v1/cart/add. Savatga mahsulot qo'shish yoki yangilash (Private Route)
export const addToCart = asyncHandler(async (req: Request, res: Response) => {
    const data: AddToCartDto = req.body;
    const userId = (req.user as IUser)._id.toString();

    const updatedCart = await cartService.addToCart(userId, data);

    res.status(200).json({
        success: true,
        message: 'Cart updated successfully.',
        data: updatedCart,
    });
});

//DELETE /api/v1/cart/remove/:productId. Savatdan mahsulotni olib tashlash (Private Route)
export const removeFromCart = asyncHandler(async (req: Request, res: Response) => {
    const productId = req.params.productId;
    const userId = (req.user as IUser)._id.toString();

    const updatedCart = await cartService.removeFromCart(userId, productId);

    res.status(200).json({
        success: true,
        message: 'Item removed from cart.',
        data: updatedCart,
    });
});

// DELETE /api/v1/cart/clear. Savatni tozalash (Private Route)
export const clearCart = asyncHandler(async (req: Request, res: Response) => {
    const userId = (req.user as IUser)._id.toString();

    const updatedCart = await cartService.clearCart(userId);

    res.status(200).json({
        success: true,
        message: 'Cart cleared successfully.',
        data: updatedCart,
    });
});