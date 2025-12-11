import mongoose, { Schema } from 'mongoose';
import { IReview } from '../types/review.interface';

const reviewSchema: Schema<IReview> = new Schema({
    user: { 
        type: mongoose.Schema.Types.ObjectId, 
        required: true, 
        ref: 'User' // Foydalanuvchiga ulanish
    },
    product: { 
        type: mongoose.Schema.Types.ObjectId, 
        required: true, 
        ref: 'Product' // Mahsulotga ulanish
    },
    rating: { 
        type: Number, 
        required: true, 
        min: 1, 
        max: 5 
    },
    comment: { 
        type: String, 
        required: true, 
        trim: true,
    },
}, {
    timestamps: true,
});

// Bir foydalanuvchi bitta mahsulotga faqat bitta sharh yozishi mumkin
reviewSchema.index({ user: 1, product: 1 }, { unique: true });

export const Review = mongoose.model<IReview>('Review', reviewSchema);
export type { IReview };