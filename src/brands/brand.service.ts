import { Brand, IBrand } from './brand.model';
import { CreateBrandDto, UpdateBrandDto } from './brand.dto';
import { CustomError } from '../common/error.handler';

export class BrandService {

    //Barcha brendlarni olish (Public)
    public async getAllBrands(): Promise<IBrand[]> {
        const brands = await Brand.find({}).sort({ name: 1 });
        return brands;
    }

    //Brendni ID orqali olish (Public)
    public async getBrandById(id: string): Promise<IBrand> {
        const brand = await Brand.findById(id);
        if (!brand) {
            throw new CustomError('Brand not found.', 404);
        }
        return brand;
    }

    //Yangi brend yaratish (Admin)
    public async createBrand(data: CreateBrandDto): Promise<IBrand> {
        const brand = await Brand.create(data);
        return brand;
    }

    //Brendni yangilash (Admin)
    public async updateBrand(id: string, data: UpdateBrandDto): Promise<IBrand> {
        const brand = await Brand.findById(id);

        if (!brand) {
            throw new CustomError('Brand not found.', 404);
        }

        if (data.name !== undefined) brand.name = data.name;
        if (data.image !== undefined) brand.image = data.image;

        const updatedBrand = await brand.save();
        return updatedBrand;
    }

    //Brendni o'chirish (Admin)
    public async deleteBrand(id: string): Promise<void> {
        const result = await Brand.findByIdAndDelete(id);
        if (!result) {
            throw new CustomError('Brand not found.', 404);
        }
    }
}