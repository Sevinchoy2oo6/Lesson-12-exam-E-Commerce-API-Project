import { IImage } from '../types/product.interface';

//Admin tomonidan yangi mahsulot yaratish uchun DTO
export interface CreateProductDto {
    name: string;
    description: string;
    brand: string;
    category: string;
    price: number;
    countInStock: number;
    images: IImage[];
}

//Mahsulotni yangilash uchun DTO
export interface UpdateProductDto {
    name?: string;
    description?: string;
    brand?: string;
    category?: string;
    price?: number;
    countInStock?: number;
    images?: IImage[];
}

//Mahsulotga yangi reyting (Review) qo'shish uchun DTO
export interface CreateReviewDto {
    rating: number; // 1 dan 5 gacha
    comment: string;
}