import { Request, Response, NextFunction } from 'express';
import { CustomError } from './error.handler';

export const notFound = (req: Request, res: Response, next: NextFunction): void => {
    const error = new CustomError(`Not Found - ${req.originalUrl}`, 404);
    next(error);
};

export const errorHandler = (err: any, req: Request, res: Response, next: NextFunction): void => {
    const statusCode = err.statusCode === 200 ? 500 : err.statusCode || 500;

    res.status(statusCode).json({
        success: false,
        message: err.message,
        stack: process.env.NODE_ENV === 'production' ? null : err.stack,
        errors: err.errors || null // Validation xatolari uchun qo'shimcha ma'lumot
    });
};