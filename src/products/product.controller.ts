import { Request, Response } from 'express';
import asyncHandler from '../utils/asyncHandler';
import { ProductService } from './product.service';
import { ReviewService } from '../reviews/review.service';
import { CreateProductDto, UpdateProductDto, CreateReviewDto } from './product.dto';
import { IUser } from '../types/user.interface';
import { CustomError } from '../common/error.handler';

const productService = new ProductService();
const reviewService = new ReviewService();

// GET /api/v1/products (Pagination va filtrlash qo'shilgan)
export const getProducts = asyncHandler(async (req: Request, res: Response) => {
    const result = await productService.getAllProducts(req.query as any);

    res.status(200).json({
        success: true,
        data: result.products,
        page: result.page,
        pages: result.pages,
        count: result.count,
    });
});

// GET /api/v1/products/:id
export const getProductById = asyncHandler(async (req: Request, res: Response) => {
    const product = await productService.getProductById(req.params.id);

    res.status(200).json({
        success: true,
        data: product,
    });
});

// POST /api/v1/products (Admin route)
export const createProduct = asyncHandler(async (req: Request, res: Response) => {
    const data: CreateProductDto = req.body;
    const userId = (req.user as IUser)._id.toString();

    const product = await productService.createProduct(data, userId);

    res.status(201).json({
        success: true,
        message: 'Product created successfully.',
        data: product,
    });
});

// PUT /api/v1/products/:id (Admin route)
export const updateProduct = asyncHandler(async (req: Request, res: Response) => {
    const data: UpdateProductDto = req.body;
    const productId = req.params.id;

    const product = await productService.updateProduct(productId, data);

    res.status(200).json({
        success: true,
        message: 'Product updated successfully.',
        data: product,
    });
});

// DELETE /api/v1/products/:id (Admin route)
export const deleteProduct = asyncHandler(async (req: Request, res: Response) => {
    const productId = req.params.id;

    await productService.deleteProduct(productId);

    res.status(200).json({
        success: true,
        message: 'Product deleted successfully.',
        data: {},
    });
});


// POST /api/v1/products/:id/reviews
export const createProductReview = asyncHandler(async (req: Request, res: Response) => {
    const { rating, comment } = req.body;
    const productId = req.params.id;
    const user = req.user as IUser;

    const data = { productId, rating, comment };

    // Sharhni ReviewService orqali yaratamiz
    const review = await reviewService.createReview(user._id.toString(), data);

    // Sharh yaratilgandan so'ng mahsulotni qayta yuklaymiz (yangi reytingni olish uchun)
    const updatedProduct = await productService.getProductById(productId);

    res.status(201).json({
        success: true,
        message: 'Review added successfully.',
        data: updatedProduct,
        review: review,
    });
});