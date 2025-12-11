import { Promo, IPromo } from './promo.model';
import { CreatePromoDto, UpdatePromoDto, ApplyPromoDto } from './promo.dto';
import { CustomError } from '../common/error.handler';
import { User } from '../users/user.model';
import { IUser } from '../types/user.interface';
import { Types } from 'mongoose';

export class PromoService {

    public async getPromoById(promoId: string): Promise<IPromo | null> {
        const promo = await Promo.findById(promoId);
        return promo;
    }

    //Kupon kodini tekshirish va chegirma miqdorini hisoblash.
    public async applyPromo(data: ApplyPromoDto, userId: string): Promise<{ discount: number, message: string, promoId: string }> {
        const { code, orderAmount } = data;

        const promo = await Promo.findOne({ code: code.toUpperCase() });
        const user = await User.findById(userId).select('+usedPromoCodes');

        if (!promo) { throw new CustomError('Invalid promo code.', 404); }
        if (!user) { throw new CustomError('User not found.', 404); }

        if (!promo.isActive || promo.expiresAt < new Date()) {
            throw new CustomError('Promo code has expired or is inactive.', 400);
        }

        //BIR MARTALIK ISHLATISHNI TEKSHIRISH
        if (user.usedPromoCodes &&
            (user.usedPromoCodes as Types.ObjectId[]).some((usedId: Types.ObjectId) =>
                usedId.equals(promo._id)
            )
        ) {
            throw new CustomError('This promo code has already been used by you.', 400);
        }

        if (orderAmount < promo.minOrderAmount) {
            throw new CustomError(`Minimum order amount of ${promo.minOrderAmount} is required.`, 400);
        }

        let discount = 0;

        if (promo.discountType === 'fixed') {
            discount = promo.discountValue;
        } else if (promo.discountType === 'percentage') {
            discount = (orderAmount * promo.discountValue) / 100;
        }

        discount = Math.min(discount, orderAmount);

        //YANGI MANTIQ: KUPOONNI FOYDALANILGANLAR RO'YXATIGA QO'SHISH 
        // user.usedPromoCodes.push(promo._id as any); // ObjectId ni massivga qo'shamiz
        // await user.save();
        return {
            discount: Math.round(discount),
            message: `${promo.discountValue}${promo.discountType === 'percentage' ? '%' : ' so\'m'} discount applied successfully.`,
            promoId: promo._id.toString()
        };
    }

    public async getAllPromos(): Promise<IPromo[]> {
        const promos = await Promo.find({}).sort({ expiresAt: 1 });
        return promos;
    }

    public async createPromo(data: CreatePromoDto): Promise<IPromo> {
        data.code = data.code.toUpperCase().trim();
        const promo = await Promo.create(data);
        return promo;
    }

    public async updatePromo(id: string, data: UpdatePromoDto): Promise<IPromo> {
        const promo = await Promo.findById(id);

        if (!promo) { throw new CustomError('Promo code not found.', 404); }

        if (data.code !== undefined) promo.code = data.code.toUpperCase().trim();
        if (data.discountType !== undefined) promo.discountType = data.discountType;
        if (data.discountValue !== undefined) promo.discountValue = data.discountValue;
        if (data.minOrderAmount !== undefined) promo.minOrderAmount = data.minOrderAmount;
        if (data.isActive !== undefined) promo.isActive = data.isActive;
        if (data.expiresAt !== undefined) promo.expiresAt = data.expiresAt;

        const updatedPromo = await promo.save();
        return updatedPromo;
    }

    public async deletePromo(id: string): Promise<void> {
        const result = await Promo.findByIdAndDelete(id);
        if (!result) { throw new CustomError('Promo code not found.', 404); }
    }
}