import mongoose, { Schema } from 'mongoose';
import { IRole, IPermission } from '../types/role.interface';

// Permission Schema
const permissionSchema: Schema<IPermission> = new Schema({
    resource: { 
        type: String, 
        required: true,
    },
    actions: { 
        type: [String], 
        required: true, 
        default: [],
    },
}, { _id: false }); // MongoDB ID yaratmaslik uchun

// Role Asosiy Schema
const roleSchema: Schema<IRole> = new Schema({
    name: { 
        type: String, 
        required: true, 
        unique: true,
        trim: true,
    },
    description: { 
        type: String, 
        required: false,
    },
    permissions: [permissionSchema],
    isDefault: { 
        type: Boolean, 
        default: false,
    }
}, {
    timestamps: true,
});

export const Role = mongoose.model<IRole>('Role', roleSchema);
export type { IRole };