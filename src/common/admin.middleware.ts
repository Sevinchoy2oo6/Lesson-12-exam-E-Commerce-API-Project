import { Request, Response, NextFunction } from 'express';
import asyncHandler from '../utils/asyncHandler';
import { CustomError } from './error.handler';
import { IUser } from '../types/user.interface';

//Foydalanuvchi Admin rolida ekanligini tekshiradi.
export const admin = asyncHandler(async (req: Request, res: Response, next: NextFunction) => {
    if (req.user && (req.user as IUser).isAdmin) {
        next();
    } else {
        throw new CustomError('Not authorized as an admin.', 403);
    }
});