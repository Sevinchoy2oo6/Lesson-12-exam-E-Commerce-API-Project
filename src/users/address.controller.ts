import { Request, Response } from 'express';
import { IUser } from '../types/user.interface';
import asyncHandler from '../utils/asyncHandler';
import { AddressService } from './address.service';
import { UpdateAddressDto } from './address.dto';

const addressService = new AddressService();

export const updateShippingAddress = asyncHandler(async (req: Request, res: Response) => {
    const userId = (req.user as IUser)._id.toString();
    const data: UpdateAddressDto = req.body;

    const addressResponse = await addressService.updateAddress(userId, data);

    res.status(200).json({
        success: true,
        message: "Shipping address updated successfully.",
        data: addressResponse,
    });
});

export const getShippingAddress = asyncHandler(async (req: Request, res: Response) => {
    const userId = (req.user as IUser)._id.toString();

    const addressResponse = await addressService.getAddress(userId);

    res.status(200).json({
        success: true,
        data: addressResponse,
    });
});