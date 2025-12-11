import { Request, Response } from 'express';
import asyncHandler from '../utils/asyncHandler';
import { ReviewService } from './review.service';
import { CreateReviewDto, UpdateReviewDto } from './review.dto';
import { IUser } from '../types/user.interface';
import { CustomError } from '../common/error.handler';

const reviewService = new ReviewService();

// PUBLIC CONTROLLERS (Routes tomonidan talab qilingan funksiya nomlari)

//GET /api/v1/reviews/product/:productId
//Bitta mahsulotning barcha sharhlarini olish (Public).
export const getReviewsByProduct = asyncHandler(async (req: Request, res: Response) => {
    const productId = req.params.productId;
    const reviews = await reviewService.getProductReviews(productId);

    res.status(200).json({
        success: true,
        count: reviews.length,
        data: reviews,
    });
});


//POST /api/v1/reviews
//Yangi sharh yaratish (Private).
export const createReview = asyncHandler(async (req: Request, res: Response) => {
    const data: CreateReviewDto = req.body;
    const userId = (req.user as IUser)._id.toString();

    const review = await reviewService.createReview(userId, data);

    res.status(201).json({
        success: true,
        message: 'Review added successfully.',
        data: review,
    });
});



//PUT /api/v1/reviews/:reviewId
//Sharhni yangilash (Private)
export const updateReview = asyncHandler(async (req: Request, res: Response) => {
    const reviewId = req.params.reviewId;
    const userId = (req.user as IUser)._id.toString();
    const data: UpdateReviewDto = req.body;

    const updatedReview = await reviewService.updateReview(reviewId, userId, data);

    res.status(200).json({
        success: true,
        message: 'Review updated successfully.',
        data: updatedReview,
    });
});


//DELETE /api/v1/reviews/:reviewId
//Sharhni o'chirish (Private/Admin)
export const deleteReview = asyncHandler(async (req: Request, res: Response) => {
    const reviewId = req.params.reviewId;
    const user = req.user as IUser;

    const isAdmin = user.isAdmin || false;

    await reviewService.deleteReview(reviewId, user._id.toString(), isAdmin);

    res.status(200).json({
        success: true,
        message: 'Review deleted successfully.',
        data: {},
    });
});


// ADMIN CONTROLLERS (Routes tomonidan talab qilingan funksiya nomlari)

//GET /api/v1/reviews
//Barcha sharhlarni olish (Admin)
export const getReviews = asyncHandler(async (req: Request, res: Response) => {
    const result = await reviewService.getAllReviews() as any;
    const reviews: any[] = result && Array.isArray(result) ? result : [];

    res.status(200).json({
        success: true,
        count: reviews.length,
        data: reviews,
    });
});


//GET /api/v1/reviews/{reviewId}
//Sharhni ID bo'yicha olish (Admin)
export const getReviewById = asyncHandler(async (req: Request, res: Response) => {
    const review: any | null = await reviewService.getReviewById(req.params.reviewId);

    if (!review) {
        throw new CustomError('Sharh topilmadi.', 404);
    }

    res.status(200).json({
        success: true,
        data: review,
    });
});