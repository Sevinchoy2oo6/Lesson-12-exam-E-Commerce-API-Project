import { Order, IOrder } from './order.model';
import { CreateOrderDto } from './order.dto';
import { CustomError } from '../common/error.handler';
import { IUser } from '../types/user.interface';
import { Product } from '../products/product.model';
import { PromoService } from '../promo/promo.service';
import { User } from '../users/user.model';
import { Types } from 'mongoose';

const promoService = new PromoService();
export class OrderService {

    //Yangi buyurtma yaratish va kuponni tekshirish
    public async createOrder(data: CreateOrderDto, userId: string): Promise<IOrder> {
        const { promoCode, orderItems, shippingPrice, taxPrice, totalPrice } = data;

        let discount = 0;
        let promoId: string | undefined;
        let finalPrice = totalPrice;

        //PROMO KODNI TEKSHIRISH VA CHEGIRMA QO'LLASH MANTIQI
        if (promoCode) {
            try {
                const promoResult = await promoService.applyPromo(
                    { code: promoCode, orderAmount: totalPrice },
                    userId
                );

                discount = promoResult.discount;
                promoId = promoResult.promoId;
                finalPrice = totalPrice - discount;

            } catch (error: any) {
                throw new CustomError(error.message || 'Invalid promo code.', 400);
            }
        }

        const orderData = {
            user: userId,
            ...data,
            //Yangi narx va chegirma ma'lumotlarini qo'shamiz
            totalPrice: finalPrice,
            promoDiscount: discount,
            promoCode: promoCode,
            promoId: promoId,
        };

        //BUYURTMA YARATISH 
        const order = await Order.create(orderData); // Modelda promoId va promoCode bo'lishi shart

        //MAHSULOT ZAXIRASINI AVTOMATIK TARZDA KAMAYTIRISH
        for (const item of orderItems) {
            const updateResult = await Product.updateOne(
                { _id: item.product, countInStock: { $gte: item.qty } },
                { $inc: { countInStock: -item.qty } }
            );
            if (updateResult.modifiedCount === 0) {
                throw new CustomError(`Product ${item.product} is out of stock or requested quantity exceeds available stock.`, 400);
            }
        }

        return order;
    }

    //Buyurtma to'langanini yangilash va kuponni userga yozish
    public async updateOrderToPaid(orderId: string, paymentResult: object): Promise<IOrder> {
        const order = await Order.findById(orderId);

        if (!order) {
            throw new CustomError('Order not found.', 404);
        }

        if (order.isPaid) {
            return order;
        }

        order.isPaid = true;
        order.paidAt = new Date(Date.now());
        order.paymentResult = paymentResult as any;

        const updatedOrder = await order.save();

        //KUPOONNI FOYDALANILGANLAR RO'YXATIGA QO'SHISH MANTIQI
        if (order.promoId) {
            const user = await User.findById(order.user).select('+usedPromoCodes');

            if (user && user.usedPromoCodes) {
                if (!(user.usedPromoCodes as Types.ObjectId[]).some(id => id.equals(order.promoId!))) {
                    user.usedPromoCodes.push(order.promoId as any);
                    await user.save();
                }
            }
        }
        return updatedOrder;
    }

    //Qolgan metodlar o'zgarishsiz qoladi
    public async getMyOrders(userId: string): Promise<IOrder[]> {
        const orders = await Order.find({ user: userId }).sort({ createdAt: -1 });
        return orders;
    }

    public async getOrderById(orderId: string): Promise<IOrder> {
        const order = await Order.findById(orderId).populate('user', 'firstName email');

        if (!order) {
            throw new CustomError('Order not found.', 404);
        }
        return order;
    }

    public async updateOrderToDelivered(orderId: string): Promise<IOrder> {
        const order = await Order.findById(orderId);

        if (!order) {
            throw new CustomError('Order not found.', 404);
        }

        order.isDelivered = true;
        order.deliveredAt = new Date(Date.now());

        const updatedOrder = await order.save();
        return updatedOrder;
    }

    public async getAllOrders(): Promise<IOrder[]> {
        const orders = await Order.find({})
            .populate('user', 'id firstName email')
            .sort({ createdAt: -1 });
        return orders;
    }
}