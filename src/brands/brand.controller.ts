import { Request, Response } from 'express';
import asyncHandler from '../utils/asyncHandler';
import { BrandService } from './brand.service';
import { CreateBrandDto, UpdateBrandDto } from './brand.dto';

const brandService = new BrandService();

// GET /api/v1/brands (Public)
export const getBrands = asyncHandler(async (req: Request, res: Response) => {
    const brands = await brandService.getAllBrands();
    res.status(200).json({
        success: true,
        count: brands.length,
        data: brands,
    });
});

// GET /api/v1/brands/:id (Public)
export const getBrandById = asyncHandler(async (req: Request, res: Response) => {
    const brand = await brandService.getBrandById(req.params.id);
    res.status(200).json({
        success: true,
        data: brand,
    });
});

// POST /api/v1/brands (Admin)
export const createBrand = asyncHandler(async (req: Request, res: Response) => {
    const data: CreateBrandDto = req.body;
    const brand = await brandService.createBrand(data);
    res.status(201).json({
        success: true,
        message: 'Brand created successfully.',
        data: brand,
    });
});

// PUT /api/v1/brands/:id (Admin)
export const updateBrand = asyncHandler(async (req: Request, res: Response) => {
    const data: UpdateBrandDto = req.body;
    const brandId = req.params.id;
    const brand = await brandService.updateBrand(brandId, data);
    res.status(200).json({
        success: true,
        message: 'Brand updated successfully.',
        data: brand,
    });
});

// DELETE /api/v1/brands/:id (Admin)
export const deleteBrand = asyncHandler(async (req: Request, res: Response) => {
    const brandId = req.params.id;
    await brandService.deleteBrand(brandId);
    res.status(200).json({
        success: true,
        message: 'Brand deleted successfully.',
        data: {},
    });
});