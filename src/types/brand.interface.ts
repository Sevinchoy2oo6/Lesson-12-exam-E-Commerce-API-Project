import { Document } from 'mongoose';

// Brendning asosiy interfeysi
export interface IBrand extends Document {
    name: string;
    slug: string; // URL uchun avtomatik yaratiladi 
    image?: string; // Brend logotipi (ixtiyoriy)
}