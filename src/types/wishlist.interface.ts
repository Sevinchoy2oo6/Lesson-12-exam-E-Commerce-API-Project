import { Document, Types } from 'mongoose';

// Istaklar ro'yxatidagi bitta mahsulot
export interface IWishlistItem {
    product: Types.ObjectId; // Mahsulot ID'si
    name: string;
    image: string;
    price: number;
}

// Istaklar ro'yxatining asosiy interfeysi
export interface IWishlist extends Document {
    user: Types.ObjectId; // Ro'yxat egasi
    items: IWishlistItem[];
}