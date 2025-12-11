import { Request, Response } from 'express';
import asyncHandler from '../utils/asyncHandler';
import { OrderService } from './order.service';
import { CustomError } from '../common/error.handler';
import { CreateOrderDto } from './order.dto';
import { IUser } from '../types/user.interface';
import { Types } from 'mongoose';

interface AuthRequest extends Request {
    user: IUser & { _id: Types.ObjectId };
}

const orderService = new OrderService();

// POST /api/v1/orders
export const createOrder = asyncHandler(async (req: Request, res: Response) => {
    const user = req.user as IUser;
    const userId = user._id.toString();
    const data: CreateOrderDto = req.body;
    const order = await orderService.createOrder(data, userId);

    res.status(201).json({
        success: true,
        message: 'Order created successfully.',
        data: order,
    });
});

// GET /api/v1/orders/my
export const getMyOrders = asyncHandler(async (req: Request, res: Response) => {
    const userId = (req.user as IUser)._id.toString();

    const orders = await orderService.getMyOrders(userId);

    res.status(200).json({
        success: true,
        count: orders.length,
        data: orders,
    });
});

// GET /api/v1/orders/{id}
export const getOrderById = asyncHandler(async (req: Request, res: Response) => {
    const order = await orderService.getOrderById(req.params.id);
    const user = req.user as IUser;

    if (user.role !== 'admin' && order.user.toString() !== user._id.toString()) {
        throw new CustomError('You are not authorized to view this order.', 403);
    }

    res.status(200).json({
        success: true,
        data: order,
    });
});

//PUT /api/v1/orders/{id}/pay
export const updateOrderToPaid = asyncHandler(async (req: Request, res: Response) => {
    const orderId = req.params.id;
    const paymentResult = req.body;

    const updatedOrder = await orderService.updateOrderToPaid(orderId, paymentResult);

    res.status(200).json({
        success: true,
        message: 'Order marked as paid successfully.',
        data: updatedOrder,
    });
});

// Admin Funksiyalari 

//GET /api/v1/orders
export const getOrders = asyncHandler(async (req: Request, res: Response) => {
    const orders = await orderService.getAllOrders();

    res.status(200).json({
        success: true,
        count: orders.length,
        data: orders,
    });
});

//PUT /api/v1/orders/{id}/deliver
export const updateOrderToDelivered = asyncHandler(async (req: Request, res: Response) => {
    const updatedOrder = await orderService.updateOrderToDelivered(req.params.id);

    res.status(200).json({
        success: true,
        message: 'Order marked as delivered successfully.',
        data: updatedOrder,
    });
});