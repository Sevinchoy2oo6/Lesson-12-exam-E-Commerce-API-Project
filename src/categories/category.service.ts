import { Category, ICategory } from './category.model';
import { CreateCategoryDto, UpdateCategoryDto } from './category.dto';
import { CustomError } from '../common/error.handler';

export class CategoryService {

    //Barcha kategoriyalarni olish (Public)
    public async getAllCategories(): Promise<ICategory[]> {
        const categories = await Category.find({}).sort({ name: 1 });
        return categories;
    }

    //Kategoriyani ID orqali olish (Public)
    public async getCategoryById(id: string): Promise<ICategory> {
        const category = await Category.findById(id);
        if (!category) {
            throw new CustomError('Category not found.', 404);
        }
        return category;
    }

    //Yangi kategoriya yaratish (Admin)
    public async createCategory(data: CreateCategoryDto): Promise<ICategory> {
        const category = await Category.create(data);
        return category;
    }

    //Kategoriyani yangilash (Admin)
    public async updateCategory(id: string, data: UpdateCategoryDto): Promise<ICategory> {
        const category = await Category.findById(id);

        if (!category) {
            throw new CustomError('Category not found.', 404);
        }

        if (data.name !== undefined) category.name = data.name;
        if (data.image !== undefined) category.image = data.image;

        const updatedCategory = await category.save();
        return updatedCategory;
    }

    //Kategoriyani o'chirish (Admin)
    public async deleteCategory(id: string): Promise<void> {
        const result = await Category.findByIdAndDelete(id);
        if (!result) {
            throw new CustomError('Category not found.', 404);
        }
    }
}