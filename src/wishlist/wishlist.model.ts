import mongoose, { Schema } from 'mongoose';
import { IWishlist, IWishlistItem } from '../types/wishlist.interface';

// WishlistItem Schema
const wishlistItemSchema: Schema<IWishlistItem> = new Schema({
    product: {
        type: mongoose.Schema.Types.ObjectId,
        required: true,
        ref: 'Product', // Product modeliga ulanish
    },
    name: { type: String, required: true },
    image: { type: String, required: true },
    price: { type: Number, required: true },
}, {
    timestamps: true, // Qachon qo'shilganini bilish uchun
});

// Wishlist Asosiy Schema
const wishlistSchema: Schema<IWishlist> = new Schema({
    user: {
        type: mongoose.Schema.Types.ObjectId,
        required: true,
        ref: 'User', // User modeliga ulanish
        unique: true, // Har bir foydalanuvchi faqat bitta ro'yxatga ega bo'ladi
    },
    items: [wishlistItemSchema],
}, {
    timestamps: true,
});

export const Wishlist = mongoose.model<IWishlist>('Wishlist', wishlistSchema);
export type { IWishlist };