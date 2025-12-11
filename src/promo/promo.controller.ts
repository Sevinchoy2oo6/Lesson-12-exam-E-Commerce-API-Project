import { Request, Response } from 'express';
import asyncHandler from '../utils/asyncHandler';
import { PromoService } from './promo.service';
import { CreatePromoDto, UpdatePromoDto, ApplyPromoDto } from './promo.dto';
import { CustomError } from '../common/error.handler';
import { IUser } from '../types/user.interface';

const promoService = new PromoService();

//POST /api/v1/promo/validate 
//Kuponni buyurtmaga qo'llash va chegirma miqdorini hisoblash.
export const validatePromoCode = asyncHandler(async (req: Request, res: Response) => {
    const data: ApplyPromoDto = req.body;
    const user = req.user as IUser;

    if (!data.code || data.orderAmount === undefined) {
        throw new CustomError('Missing promo code or order amount.', 400);
    }

    const result = await promoService.applyPromo(data, user._id.toString());

    res.status(200).json({
        success: true,
        message: result.message,
        data: {
            discount: result.discount,
            promoId: result.promoId,
        },
    });
});

//GET /api/v1/promo (Admin) 
export const getPromoCodes = asyncHandler(async (req: Request, res: Response) => {
    const promos = await promoService.getAllPromos();

    res.status(200).json({
        success: true,
        count: promos.length,
        data: promos,
    });
});

export const createPromoCode = asyncHandler(async (req: Request, res: Response) => {
    const data: CreatePromoDto = req.body;
    const promo = await promoService.createPromo(data);
    res.status(201).json({ success: true, message: 'Promo code created successfully.', data: promo });
});

export const getPromoCodeById = asyncHandler(async (req: Request, res: Response) => {
    const promoId = req.params.id;
    const promo = await promoService.getPromoById(promoId);

    if (!promo) {
        throw new CustomError('Promo code not found.', 404);
    }

    res.status(200).json({ success: true, data: promo });
});

export const updatePromoCode = asyncHandler(async (req: Request, res: Response) => {
    const data: UpdatePromoDto = req.body;
    const promoId = req.params.id;
    const promo = await promoService.updatePromo(promoId, data);
    res.status(200).json({ success: true, message: 'Promo code updated successfully.', data: promo });
});

export const deletePromoCode = asyncHandler(async (req: Request, res: Response) => {
    const promoId = req.params.id;
    await promoService.deletePromo(promoId);
    res.status(200).json({ success: true, message: 'Promo code deleted successfully.', data: {} });
});