import mongoose, { Schema } from 'mongoose';
import { IPromo } from '../types/promo.interface';

const promoSchema: Schema<IPromo> = new Schema({
    code: { 
        type: String, 
        required: true, 
        unique: true, 
        uppercase: true,
        trim: true,
    },
    discountType: { 
        type: String, 
        required: true, 
        enum: ['percentage', 'fixed'],
    },
    discountValue: { 
        type: Number, 
        required: true, 
        min: 0,
    },
    minOrderAmount: { 
        type: Number, 
        required: true, 
        default: 0,
        min: 0,
    },
    isActive: { 
        type: Boolean, 
        required: true, 
        default: true,
    },
    expiresAt: { 
        type: Date, 
        required: true, 
    },
}, {
    timestamps: true,
});

export const Promo = mongoose.model<IPromo>('Promo', promoSchema);
export type { IPromo };