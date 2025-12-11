import { Request, Response, NextFunction } from 'express';

type AsyncFunction = (req: Request, res: Response, next: NextFunction) => Promise<any>;

// Middleware: Asinxron funksiyalardagi xatolarni avtomatik NextFunction'ga uzatish
const asyncHandler = (fn: AsyncFunction) => 
    (req: Request, res: Response, next: NextFunction) => {
        Promise.resolve(fn(req, res, next)).catch(next);
    };

export default asyncHandler;