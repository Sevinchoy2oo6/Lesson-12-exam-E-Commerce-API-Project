import mongoose, { Schema } from 'mongoose';
import { IBrand } from '../types/brand.interface';
import slugify from 'slugify'; 

const brandSchema: Schema<IBrand> = new Schema({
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

brandSchema.pre('save', function (next: Function) { 
    if (this.isModified('name')) {
        this.slug = slugify(this.name, { lower: true });
    }
    next();
});

export const Brand = mongoose.model<IBrand>('Brand', brandSchema);
export type { IBrand };