import { Request, Response } from 'express';
import asyncHandler from '../utils/asyncHandler';
import { PaymentService } from './payment.service';
import { OrderService } from '../orders/order.service';

const paymentService = new PaymentService();
const orderService = new OrderService();

// POST /api/v1/payment/intent/:orderId
export const createPaymentIntent = asyncHandler(async (req: Request, res: Response) => {
    const orderId = req.params.orderId;

    // Buyurtma narxini olish
    const order = await orderService.getOrderById(orderId);
    const amount = order.totalPrice; // Umumiy narx

    const paymentIntent = await paymentService.createPaymentIntent(orderId, amount);

    res.status(200).json({
        success: true,
        data: {
            orderId: orderId,
            amount: amount,
            clientSecret: paymentIntent.clientSecret, // Frontend to'lovni tasdiqlashi uchun
        },
    });
});