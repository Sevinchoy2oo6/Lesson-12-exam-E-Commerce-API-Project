import mongoose, { Schema } from 'mongoose';
import { ICart, ICartItem } from '../types/cart.interface';

//CartItem Schema
const cartItemSchema: Schema<ICartItem> = new Schema({
    product: {
        type: mongoose.Schema.Types.ObjectId,
        required: true,
        ref: 'Product', // Product modeliga ulanish
    },
    name: { type: String, required: true },
    image: { type: String, required: true },
    price: { type: Number, required: true },
    qty: { type: Number, required: true, default: 1 },
});

//Cart Asosiy Schema
const cartSchema: Schema<ICart> = new Schema({
    user: {
        type: mongoose.Schema.Types.ObjectId,
        required: true,
        ref: 'User', // User modeliga ulanish
        unique: true, // Har bir foydalanuvchi faqat bitta savatga ega bo'ladi
    },
    cartItems: [cartItemSchema],
    totalQuantity: { type: Number, required: true, default: 0 },
    totalPrice: { type: Number, required: true, default: 0.0 },
}, {
    timestamps: true,
});

export const Cart = mongoose.model<ICart>('Cart', cartSchema);
export type { ICart, ICartItem };