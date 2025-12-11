import mongoose, { Schema } from 'mongoose';
import { ICategory } from '../types/category.interface';
import slugify from 'slugify'; 

const categorySchema: Schema<ICategory> = new Schema({
    name: { 
        type: String, 
        required: true, 
        unique: true, 
        trim: true,
    },
    slug: { 
        type: String, 
        unique: true, 
        required: true, 
        lowercase: true,
    },
    image: { 
        type: String, 
        required: false, 
    },
}, {
    timestamps: true,
});

categorySchema.pre('save', function (next: Function) {
    if (this.isModified('name')) {
        this.slug = slugify(this.name, { lower: true });
    }
    next();
});

export const Category = mongoose.model<ICategory>('Category', categorySchema);
export type { ICategory };