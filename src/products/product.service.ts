import { Product, IProduct } from './product.model';
import { CreateProductDto, UpdateProductDto } from './product.dto';
import { CustomError } from '../common/error.handler';
import { IQuery, IPaginatedResult } from '../types/product.interface';

export class ProductService {

    //Barcha mahsulotlarni pagination, qidiruv va murakkab filtrlar bilan olish.
    public async getAllProducts(query: IQuery): Promise<IPaginatedResult<IProduct>> {
        const pageSize = Number(query.limit) || 10;
        const page = Number(query.page) || 1;
        const skip = pageSize * (page - 1);

        //ASOSIY FILTER QURUVCHI
        const filter: any = {};

        //Qidiruv (Search) mantiqi
        if (query.keyword) {
            filter.name = {
                $regex: query.keyword,
                $options: 'i', // Case-insensitive
            };
        }

        //JSONB kabi Murakkab Filterlar (query.filters)
        if (query.filters) {
            try {
                const filtersObj = JSON.parse(query.filters);

                for (const key in filtersObj) {
                    if (filtersObj.hasOwnProperty(key)) {
                        const value = filtersObj[key];

                        // Narx filtrlari uchun maxsus ishlov (gte, lte)
                        if (key.includes('[') && key.includes(']')) {
                            const [field, operator] = key.replace(/\]/g, '').split('[');
                            filter[field] = { ...filter[field], [`$${operator}`]: Number(value) };
                        } else {
                            // Oddiy filtrlash (category, brand, etc.)
                            filter[key] = value;
                        }
                    }
                }
            } catch (error) {
                throw new CustomError('Invalid JSON format for filters.', 400);
            }
        }

        const sort: any = {};
        if (query.sort) {
            const parts = query.sort.split('_');
            if (parts.length === 2) {
                sort[parts[0]] = parts[1] === 'desc' ? -1 : 1;
            }
        } else {
            sort.createdAt = -1;
        }


        const products = await Product.find(filter)
            .sort(sort)
            .skip(skip)
            .limit(pageSize)
            .select('-reviews');

        const count = await Product.countDocuments(filter);

        //Natijalarni pagination ma'lumotlari bilan qaytarish
        return {
            products: products,
            page: page,
            pages: Math.ceil(count / pageSize),
            count: count,
        };
    }

    //Qolgan metodlar o'zgarishsiz qoladi
    public async getProductById(id: string): Promise<IProduct> {
        const product = await Product.findById(id).select('-reviews');

        if (!product) {
            throw new CustomError('Product not found.', 404);
        }
        return product;
    }

    public async createProduct(data: CreateProductDto, userId: string): Promise<IProduct> {
        const productData = {
            ...data,
            user: userId,
            rating: 0,
            numReviews: 0,
        };

        const product = await Product.create(productData);
        return product;
    }

    public async updateProduct(id: string, data: UpdateProductDto): Promise<IProduct> {
        const product = await Product.findById(id);

        if (!product) { throw new CustomError('Product not found.', 404); }

        if (data.name !== undefined) product.name = data.name;
        if (data.description !== undefined) product.description = data.description;
        if (data.brand !== undefined) product.brand = data.brand;
        if (data.category !== undefined) product.category = data.category;
        if (data.price !== undefined) product.price = data.price;
        if (data.countInStock !== undefined) product.countInStock = data.countInStock;

        const updatedProduct = await product.save();
        return updatedProduct;
    }

    public async deleteProduct(id: string): Promise<void> {
        const product = await Product.findById(id);

        if (!product) { throw new CustomError('Product not found.', 404); }

        await product.deleteOne();
    }
}