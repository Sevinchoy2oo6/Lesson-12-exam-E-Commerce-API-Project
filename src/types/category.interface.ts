import { Document } from 'mongoose';

// Kategoriyaning asosiy interfeysi
export interface ICategory extends Document {
    name: string;
    slug: string; // URL uchun avtomatik yaratiladi
    image?: string; // Kategoriya rasmi (ixtiyoriy)
}