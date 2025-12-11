import mongoose, { Schema } from 'mongoose';
import { IOrder, IShippingAddress, IOrderItem, IPaymentResult } from '../types/order.interface';

//ShippingAddress Schema
const shippingAddressSchema: Schema<IShippingAddress> = new Schema({
    address: { type: String, required: true },
    city: { type: String, required: true },
    postalCode: { type: String, required: true },
    country: { type: String, required: true },
});

//OrderItem Schema
const orderItemSchema: Schema<IOrderItem> = new Schema({
    name: { type: String, required: true },
    qty: { type: Number, required: true },
    image: { type: String, required: true },
    price: { type: Number, required: true },
    product: {
        type: mongoose.Schema.Types.ObjectId,
        required: true,
        ref: 'Product', // Product modeliga ulanish
    },
});

//Order (Buyurtma) Asosiy Schema
const orderSchema: Schema<IOrder> = new Schema({
    user: {
        type: mongoose.Schema.Types.ObjectId,
        required: true,
        ref: 'User', // User modeliga ulanish
    },
    orderItems: [orderItemSchema],
    shippingAddress: shippingAddressSchema,
    paymentMethod: { type: String, required: true },
    paymentResult: { type: Object, required: false },

    //Narxlar
    itemsPrice: { type: Number, required: true, default: 0.0 },
    shippingPrice: { type: Number, required: true, default: 0.0 },
    taxPrice: { type: Number, required: true, default: 0.0 },
    totalPrice: { type: Number, required: true, default: 0.0 }, // Chegirma qo'llanilgandan keyin hisoblanadi

    //YANGI QO'SHILGAN CHEGIRMA MAYDONLARI 
    promoCode: { type: String, default: null },
    promoDiscount: { type: Number, default: 0 },
    promoId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'PromoCode',
        default: null,
        required: false
    },

    // Holat
    isPaid: { type: Boolean, required: true, default: false },
    paidAt: { type: Date, required: false },
    isDelivered: { type: Boolean, required: true, default: false },
    deliveredAt: { type: Date, required: false },
}, {
    timestamps: true,
});

export const Order = mongoose.model<IOrder>('Order', orderSchema);
export type { IOrder };