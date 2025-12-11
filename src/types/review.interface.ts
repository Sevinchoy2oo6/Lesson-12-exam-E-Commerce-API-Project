import { Document, Types } from 'mongoose';

// Sharhning asosiy interfeysi
export interface IReview extends Document {
    user: Types.ObjectId; // Sharh bergan foydalanuvchi
    product: Types.ObjectId; // Sharh berilgan mahsulot
    rating: number; // Reyting (1 dan 5 gacha)
    comment: string; // Sharh matni
}