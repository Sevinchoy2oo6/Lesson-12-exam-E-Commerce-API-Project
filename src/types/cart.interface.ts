import { Document, Types } from 'mongoose';

// Savatdagi bitta mahsulot
export interface ICartItem {
    product: Types.ObjectId; // Mahsulot ID'si
    name: string;
    image: string;
    price: number;
    qty: number; // Mahsulot soni
}

// Savatning asosiy interfeysi
export interface ICart extends Document {
    user: Types.ObjectId; // Savat egasi
    cartItems: ICartItem[];
    totalQuantity: number;
    totalPrice: number;
}