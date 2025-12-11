import { Document, Types } from 'mongoose';

//IImage interfeysi (Rasm)
export interface IImage {
    url: string;
    public_id: string; 
}

//IReview interfeysi (Reyting)
export interface IReview {
    user: Types.ObjectId | string; // DB dagi User ID
    name: string;
    rating: number; // 1 dan 5 gacha
    comment: string;
}

//IProduct interfeysi (Mahsulot)
export interface IProduct extends Document {
    name: string;
    description: string;
    brand: string;
    category: string;
    price: number;
    countInStock: number;
    images: IImage[];
    reviews: IReview[];
    rating: number;
    numReviews: number;
    user: Types.ObjectId | string; // DB dagi Admin ID
}

//IQuery interfeysi (Mahsulotlarni Filtrlash/Sahifalash So'rovlari uchun)
//ProductService da ishlatiladi
export interface IQuery {
    page?: string; // Hozirgi sahifa raqami
    limit?: string; // Sahifadagi elementlar soni
    keyword?: string; // Qidiruv so'zi
    sort?: string; // Saralash tartibi (masalan: price_desc)
    filters?: string;
}

//IPaginatedResult interfeysi (Sahifalash Natijasi uchun)
//ProductService dagi getAllProducts metodining qaytarish turi
export interface IPaginatedResult<T> {
    products: T[]; // Mahsulotlar ro'yxati
    page: number; // Hozirgi sahifa
    pages: number; // Jami sahifalar soni
    count: number; // Jami topilgan elementlar soni
}