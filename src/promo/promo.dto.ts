import { IPromo } from '../types/promo.interface';

//Yangi kupon yaratish uchun DTO (Admin).
export type CreatePromoDto = Omit<IPromo, '_id' | 'createdAt' | 'updatedAt' | 'isActive'> & {
    isActive?: boolean;
};

//Kuponni yangilash uchun DTO (Admin).
export type UpdatePromoDto = Partial<CreatePromoDto>;

//Kuponni tekshirish uchun DTO (Public).
export interface ApplyPromoDto {
    code: string;
    orderAmount: number; // Kupon qo'llanilayotgan buyurtmaning jami narxi
}