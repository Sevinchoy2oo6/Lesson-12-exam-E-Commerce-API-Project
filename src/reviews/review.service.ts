import { Review, IReview } from './review.model';
import { Product, IProduct } from '../products/product.model';
import { Order, IOrder } from '../orders/order.model'; // Sotib olishni tekshirish uchun
import { CreateReviewDto, UpdateReviewDto } from './review.dto';
import { CustomError } from '../common/error.handler';

export class ReviewService {
    getReviewById(reviewId: string): any {
        throw new Error('Method not implemented.');
    }
    public async getAllReviews(): Promise<IReview[]> {
        return await Review.find({}).sort({ createdAt: -1 });
    }


    // Mahsulot reytingini yangilash 
    private async updateProductRating(productId: string): Promise<void> {
        const product = await Product.findById(productId);
        if (!product) return;

        const reviews = await Review.find({ product: productId });

        if (reviews.length === 0) {
            product.rating = 0;
            product.numReviews = 0;
        } else {
            const totalRating = reviews.reduce((acc, item) => acc + item.rating, 0);
            product.rating = totalRating / reviews.length;
            product.numReviews = reviews.length;
        }

        product.rating = Math.round(product.rating * 10) / 10;
        await product.save();
    }



    // Yangi sharh yaratish (Faqat sotib olganlar uchun).

    public async createReview(userId: string, data: CreateReviewDto): Promise<IReview> {
        const { productId, rating, comment } = data;

        const product = await Product.findById(productId);
        if (!product) { throw new CustomError('Product not found.', 404); }

        //SOTIB OLGANLIGINI TEKSHIRISH 
        const hasBoughtProduct = await Order.findOne({
            user: userId,
            'orderItems.product': productId,
            isPaid: true
        });

        if (!hasBoughtProduct) {
            throw new CustomError('You can only review products you have purchased and paid for.', 403);
        }

        //Oldin sharh qoldirganmi tekshirish
        const alreadyReviewed = await Review.findOne({ user: userId, product: productId });
        if (alreadyReviewed) {
            throw new CustomError('You have already reviewed this product.', 400);
        }

        //Yangi sharhni yaratish
        const review = await Review.create({
            user: userId,
            product: productId,
            rating,
            comment,
        });

        //Mahsulotning umumiy reytingini yangilash
        await this.updateProductRating(productId);

        return review;
    }

    public async updateReview(reviewId: string, userId: string, data: UpdateReviewDto): Promise<IReview> {
        const review = await Review.findOne({ _id: reviewId, user: userId });

        if (!review) { throw new CustomError('Review not found or you are not authorized to edit it.', 404); }

        if (data.rating !== undefined) review.rating = data.rating;
        if (data.comment !== undefined) review.comment = data.comment;

        const updatedReview = await review.save();

        await this.updateProductRating(review.product.toString());
        return updatedReview;
    }

    public async deleteReview(reviewId: string, userId: string, isAdmin: boolean): Promise<void> {
        const query = isAdmin ? { _id: reviewId } : { _id: reviewId, user: userId };
        const review = await Review.findOne(query);

        if (!review) { throw new CustomError('Review not found or you are not authorized to delete it.', 404); }

        await review.deleteOne();

        await this.updateProductRating(review.product.toString());
    }

    public async getProductReviews(productId: string): Promise<IReview[]> {
        const reviews = await Review.find({ product: productId })
            .populate('user', 'firstName email')
            .sort({ createdAt: -1 });

        return reviews;
    }
}