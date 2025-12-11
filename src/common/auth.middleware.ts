import jwt, { JwtPayload } from 'jsonwebtoken';
import { Request, Response, NextFunction } from 'express';
import asyncHandler from '../utils/asyncHandler';
import { User } from '../users/user.model';
import { CustomError } from './error.handler';

// JWT payload uchun interface
interface TokenPayload extends JwtPayload {
    id: string; // Token ichida saqlangan foydalanuvchi ID'si
}

export const protect = asyncHandler(async (req: Request, res: Response, next: NextFunction) => {
    let token: string | undefined;

    //Tokenni Header dan olish
    if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
        token = req.headers.authorization.split(' ')[1];
    } 
   
    //Token mavjud emas
    if (!token) {
        throw new CustomError('Not authorized, token not found.', 401);
    }

    try {
        //Tokenni tekshirish
        const decoded = jwt.verify(token, process.env.JWT_SECRET as string) as TokenPayload;

        //Foydalanuvchini DB dan topish (parolsiz)
        const user = await User.findById(decoded.id).select('-password');

        if (!user) {
            throw new CustomError('User belonging to this token no longer exists.', 401);
        }

        //Foydalanuvchini Request obyektiga joylash
        req.user = user; 
        
        next();
    } catch (error) {
        // Tokenning muddati o'tgan yoki noto'g'ri bo'lsa
        throw new CustomError('Not authorized, token failed.', 401);
    }
});