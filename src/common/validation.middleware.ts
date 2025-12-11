import { Request, Response, NextFunction } from 'express';
import Joi from 'joi';
import { CustomError } from './error.handler';

// Joi sxemasini qabul qiluvchi universal middleware
export const validate = (schema: Joi.ObjectSchema) => 
    (req: Request, res: Response, next: NextFunction) => {
        
    // Validatsiyadan o'tkaziladigan ma'lumotlar
    const validationSource = { 
        body: req.body, 
        params: req.params, 
        query: req.query 
    };

    // Ma'lumotni sxema bo'yicha tekshirish
    const { error, value } = schema.validate(validationSource.body, { abortEarly: false, allowUnknown: true });

    if (error) {
        // Xatolarni formatlash
        const errorDetails = error.details.map(detail => ({
            field: detail.path.join('.'),
            message: detail.message.replace(/['"]/g, ''),
        }));

        // 400 Bad Request xatosini chiqarish
        throw new CustomError('Validation Error', 400, errorDetails);
    }

    // Agar validatsiya muvaffaqiyatli bo'lsa, req.body'ni tozalangan ma'lumotlar bilan yangilash
    req.body = value;
    
    next();
};