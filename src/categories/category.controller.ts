import { Request, Response } from 'express';
import asyncHandler from '../utils/asyncHandler';
import { CategoryService } from './category.service';
import { CreateCategoryDto, UpdateCategoryDto } from './category.dto';

const categoryService = new CategoryService();

// GET /api/v1/categories (Public)
export const getCategories = asyncHandler(async (req: Request, res: Response) => {
    const categories = await categoryService.getAllCategories();
    res.status(200).json({
        success: true,
        count: categories.length,
        data: categories,
    });
});

// GET /api/v1/categories/:id (Public)
export const getCategoryById = asyncHandler(async (req: Request, res: Response) => {
    const category = await categoryService.getCategoryById(req.params.id);
    res.status(200).json({
        success: true,
        data: category,
    });
});

// POST /api/v1/categories (Admin)
export const createCategory = asyncHandler(async (req: Request, res: Response) => {
    const data: CreateCategoryDto = req.body;
    const category = await categoryService.createCategory(data);
    res.status(201).json({
        success: true,
        message: 'Category created successfully.',
        data: category,
    });
});

// PUT /api/v1/categories/:id (Admin)
export const updateCategory = asyncHandler(async (req: Request, res: Response) => {
    const data: UpdateCategoryDto = req.body;
    const categoryId = req.params.id;
    const category = await categoryService.updateCategory(categoryId, data);
    res.status(200).json({
        success: true,
        message: 'Category updated successfully.',
        data: category,
    });
});

// DELETE /api/v1/categories/:id (Admin)
export const deleteCategory = asyncHandler(async (req: Request, res: Response) => {
    const categoryId = req.params.id;
    await categoryService.deleteCategory(categoryId);
    res.status(200).json({
        success: true,
        message: 'Category deleted successfully.',
        data: {},
    });
});