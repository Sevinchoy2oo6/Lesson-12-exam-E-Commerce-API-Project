import mongoose, { Schema, SchemaDefinition, Document } from 'mongoose';
import { IProduct, IReview, IImage } from '../types/product.interface'; 

//Review (Reyting) Schema
const reviewSchema = new Schema<IReview>({ 
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    name: { type: String, required: true },
    rating: { type: Number, required: true },
    comment: { type: String, required: true },
}, {
    timestamps: true,
});

//Image (Rasm) Schema
const imageSchema = new Schema<IImage>({
    url: { type: String, required: true },
    public_id: { type: String, required: true },
});

const productSchema = new Schema<IProduct>({
    user: { 
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true,
    },
    name: { type: String, required: true, trim: true },
    description: { type: String, required: true },
    brand: { type: String, required: true },
    category: { type: String, required: true },
    price: { type: Number, required: true, default: 0 },
    countInStock: { type: Number, required: true, default: 0 },
    images: [imageSchema], 
    reviews: [reviewSchema], 
    
    rating: { type: Number, required: true, default: 0 },
    numReviews: { type: Number, required: true, default: 0 },
}, {
    timestamps: true,
});

//Model va Interfeysni Export qilish
export const Product = mongoose.model<IProduct>('Product', productSchema);
export type { IProduct }; // Service da ishlatish uchun