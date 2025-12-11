import Joi from 'joi';

// General Joi options
const joiOptions = {
    abortEarly: false, // Return all errors
    allowUnknown: true, // Allow unknown fields
    stripUnknown: true // Remove unknown fields
};

// AUTH Schemas 
export const RegisterSchema = Joi.object({
    email: Joi.string().email().required().messages({
        'string.email': 'Email address must be a valid format.',
        'any.required': 'Email is required.', 
    }),
    password: Joi.string().min(6).required().messages({
        'string.min': 'Password must be at least 6 characters long.', 
        'any.required': 'Password is required.', 
    }),
    firstName: Joi.string().required(),
    lastName: Joi.string().optional(),
}).options(joiOptions);

export const LoginSchema = Joi.object({
    email: Joi.string().email().required(),
    password: Joi.string().min(6).required(),
    // Additional field for Cart Merging
    mergeItems: Joi.array().items(
        Joi.object({
            productId: Joi.string().required(), // ObjectId string
            quantity: Joi.number().min(1).required(),
        })
    ).optional(),
}).options(joiOptions);

//PRODUCT Schemas 
export const ProductSchema = Joi.object({
    name: Joi.string().min(3).required(),
    description: Joi.string().optional(),
    price: Joi.number().min(0).required(),
    category: Joi.string().required(), // ObjectId
    brand: Joi.string().required(), // ObjectId
    stock: Joi.number().min(0).required(),
    imageUrl: Joi.string().uri().required(),
}).options(joiOptions);

//REVIEW Schemas
export const ReviewSchema = Joi.object({
    productId: Joi.string().required(),
    rating: Joi.number().integer().min(1).max(5).required(),
    comment: Joi.string().min(5).max(500).required(),
}).options(joiOptions);

//PROMO Schemas
export const CreatePromoSchema = Joi.object({
    code: Joi.string().min(3).required(),
    discountType: Joi.string().valid('percentage', 'fixed').required(),
    discountValue: Joi.number().min(1).required(),
    minOrderAmount: Joi.number().min(0).required(),
    expiresAt: Joi.date().iso().required(),
    isActive: Joi.boolean().optional(),
}).options(joiOptions);

export const ApplyPromoSchema = Joi.object({
    code: Joi.string().required(),
    orderAmount: Joi.number().min(0).required(),
}).options(joiOptions);

//ORDER Schemas 
export const CreateOrderSchema = Joi.object({
    orderItems: Joi.array().items(Joi.object({
        product: Joi.string().required(), // Product ID
        qty: Joi.number().integer().min(1).required(),
    })).min(1).required(),
    shippingAddress: Joi.object({
        address: Joi.string().required(),
        city: Joi.string().required(),
        postalCode: Joi.string().required(),
        country: Joi.string().required(),
    }).required(),
    paymentMethod: Joi.string().valid('Stripe', 'PayPal', 'CashOnDelivery').required(),
    // If PromoCode is used
    promoCode: Joi.string().optional(),
    // Note: Calculated prices are checked at the Service level
}).options(joiOptions);