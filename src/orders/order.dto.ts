import { IShippingAddress, IOrderItem } from '../types/order.interface';

//Frontend dan yangi buyurtma yaratish uchun qabul qilinadigan DTO
export interface CreateOrderDto {
    orderItems: IOrderItem[];
    shippingAddress: IShippingAddress;
    paymentMethod: string;
    itemsPrice: number;
    shippingPrice: number;
    taxPrice: number;
    totalPrice: number;
  
    promoCode?: string; // Chegirma kupon kodi (ixtiyoriy)
}