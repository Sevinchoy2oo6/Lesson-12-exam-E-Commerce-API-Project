import { IWishlist, IWishlistItem } from '../types/wishlist.interface';
import { WishlistProductDto } from './wishlist.dto';
import { CustomError } from '../common/error.handler';
import { Product } from '../products/product.model';
import { Wishlist } from './wishlist.model';

export class WishlistService {

    //Foydalanuvchining istaklar ro'yxatini topadi yoki yangi ro'yxat yaratadi.
    public async getOrCreateWishlist(userId: string): Promise<IWishlist> {
        let wishlist = await Wishlist.findOne({ user: userId }).populate({
            path: 'items.product',
            select: 'name price image',
        });

        if (!wishlist) {
            wishlist = await Wishlist.create({ user: userId, items: [] });
        }
        return wishlist;
    }

    //Ro'yxatga mahsulot qo'shish.
    public async addItemToWishlist(userId: string, data: WishlistProductDto): Promise<IWishlist> {
        const wishlist = await this.getOrCreateWishlist(userId);
        const productId = data.productId;

        // Mahsulot mavjudligini tekshirish
        const product = await Product.findById(productId);
        if (!product) {
            throw new CustomError('Product not found.', 404);
        }

        // Allaqaon qo'shilganmi tekshirish
        const alreadyInList = wishlist.items.some(
            (item) => item.product.toString() === productId
        );

        if (alreadyInList) {
            return wishlist; // Agar allaqachon mavjud bo'lsa, o'zgarishsiz qaytaramiz
        }

        // Yangi mahsulotni qo'shish
        const newItem: IWishlistItem = {
            product: product._id,
            name: product.name,
            image: product.images[0].url,
            price: product.price,
        } as IWishlistItem;

        wishlist.items.push(newItem);
        await wishlist.save();
        return wishlist;
    }

    // Ro'yxatdan mahsulotni olib tashlash.

    public async removeItemFromWishlist(userId: string, productId: string): Promise<IWishlist> {
        const wishlist = await this.getOrCreateWishlist(userId);

        wishlist.items = wishlist.items.filter(
            (item) => item.product.toString() !== productId
        );

        await wishlist.save();
        return wishlist;
    }
}