import { Document } from 'mongoose';

// Kupon (Promo) ning asosiy interfeysi
export interface IPromo extends Document {
    code: string; // Kupon kodi (masalan, SUMMER20)
    discountType: 'percentage' | 'fixed'; // Chegirma turi
    discountValue: number; // Chegirma qiymati (masalan, 10% yoki 50000 so'm)
    minOrderAmount: number; // Chegirma uchun minimal buyurtma narxi
    isActive: boolean;
    expiresAt: Date;
}