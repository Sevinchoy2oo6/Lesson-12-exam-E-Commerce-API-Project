import { Cart, ICart, ICartItem } from './cart.model';
import { AddToCartDto } from './cart.dto';
import { CustomError } from '../common/error.handler';
import { Product } from '../products/product.model';
import { Types } from 'mongoose';

export class CartService {

    // Foydalanuvchining savatini topadi yoki yangi savat yaratadi
    public async getOrCreateCart(userId: string): Promise<ICart> {
        let cart = await Cart.findOne({ user: userId }).populate({
            path: 'cartItems.product',
            select: 'name price image'
        });

        if (!cart) {
            cart = await Cart.create({ user: userId, cartItems: [] });
        }
        return cart;
    }

    //Savatdagi mahsulotlarni va umumiy narxni hisoblaydi
    private calculateCartTotals(cart: ICart): void {
        let totalQty = 0;
        let totalPrice = 0;

        for (const item of cart.cartItems) {
            totalQty += item.qty;
            totalPrice += item.price * item.qty;
        }

        cart.totalQuantity = totalQty;
        cart.totalPrice = totalPrice;
    }

    //Savatga mahsulot qo'shish yoki mavjud mahsulot sonini yangilash
    public async addToCart(userId: string, data: AddToCartDto): Promise<ICart> {
        const cart = await this.getOrCreateCart(userId);

        const product = await Product.findById(data.productId);

        if (!product) {
            throw new CustomError('Product not found.', 404);
        }

        const itemIndex = cart.cartItems.findIndex(
            (item) => item.product.toString() === data.productId
        );

        if (itemIndex > -1) {
            const cartItem = cart.cartItems[itemIndex];
            cartItem.qty = data.qty;
        } else {
            const newCartItem: ICartItem = {
                product: product._id,
                name: product.name,
                image: product.images[0].url,
                price: product.price,
                qty: data.qty,
            } as ICartItem;

            cart.cartItems.push(newCartItem);
        }

        this.calculateCartTotals(cart);
        await cart.save();
        return cart;
    }

    //Savatdan mahsulotni olib tashlash
    public async removeFromCart(userId: string, productId: string): Promise<ICart> {
        const cart = await this.getOrCreateCart(userId);

        cart.cartItems = cart.cartItems.filter(
            (item) => item.product.toString() !== productId
        );

        this.calculateCartTotals(cart);
        await cart.save();
        return cart;
    }

    //Savatni to'liq tozalash
    public async clearCart(userId: string): Promise<ICart> {
        const cart = await this.getOrCreateCart(userId);

        cart.cartItems = [];
        this.calculateCartTotals(cart);

        await cart.save();
        return cart;
    }

    //Anonim savatdagi mahsulotlarni tizimga kirgan foydalanuvchining savatiga qo'shadi (birlashtiradi)
    public async mergeAnonymousCart(
        userId: string,
        items: { productId: string; quantity: number }[],
    ): Promise<ICart> {
        const userCart = await this.getOrCreateCart(userId);

        if (!userCart) {
            throw new CustomError('User cart not found after creation attempt.', 500);
        }

        for (const item of items) {
            const { productId, quantity } = item;

            const product = await Product.findById(productId);
            if (!product) continue;

            const existingItemIndex = userCart.cartItems.findIndex(
                (i) => i.product.toString() === productId
            );

            if (existingItemIndex > -1) {
                userCart.cartItems[existingItemIndex].qty += quantity;
            } else {
                const newCartItem: ICartItem = {
                    product: product._id,
                    name: product.name,
                    image: product.images[0].url,
                    price: product.price,
                    qty: quantity,
                } as ICartItem;

                userCart.cartItems.push(newCartItem);
            }
        }

        this.calculateCartTotals(userCart);
        await userCart.save();
        return userCart;
    }
}