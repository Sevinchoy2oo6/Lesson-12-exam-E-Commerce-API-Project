import { Document, Types } from 'mongoose';

//Yetkazib berish manzili
export interface IShippingAddress {
    address: string;
    city: string;
    postalCode: string;
    country: string;
}

//Buyurtma qilingan bitta mahsulot
export interface IOrderItem {
    name: string;
    qty: number;
    image: string;
    price: number;
    product: Types.ObjectId; 
}

//To'lov ma'lumotlari
export interface IPaymentResult {
    id: string;
    status: string;
    update_time: string;
    email_address: string;
}

//Order (Buyurtma) asosiy interfeysi
export interface IOrder extends Document {
    user: Types.ObjectId; // Buyurtma bergan foydalanuvchi
    orderItems: IOrderItem[];
    shippingAddress: IShippingAddress;
    paymentMethod: string;
    paymentResult: IPaymentResult; 
    
    // Narxlar
    itemsPrice: number;
    shippingPrice: number;
    taxPrice: number;
    totalPrice: number;

    // YANGI QO'SHILGAN CHEGIRMA MAYDONLARI 
    promoCode?: string;     // Ishlatilgan kupon kodi
    promoDiscount?: number; // Kupon taqdim etgan chegirma miqdori
    promoId?: Types.ObjectId; // Ishlatilgan kuponning ID si
   

    // Holat (Status)
    isPaid: boolean;
    paidAt: Date;
    isDelivered: boolean;
    deliveredAt: Date;
}