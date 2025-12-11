import { Document, Types } from 'mongoose';

// Ruxsat (Permission) interfeysi
export interface IPermission {
    resource: string; 
    actions: string[]; 
}

// Rolning asosiy interfeysi
export interface IRole extends Document {
    name: string; // Rol nomi (masalan, 'Admin', 'Customer', 'Editor')
    description?: string;
    permissions: IPermission[];
    isDefault: boolean; // Yangi ro'yxatdan o'tganlarga beriladigan rol
}