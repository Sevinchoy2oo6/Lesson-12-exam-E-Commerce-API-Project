import mongoose, { Document } from 'mongoose';

//Address type 
export interface IAddress {
    country: string;
    city: string;
    street: string;
    zipCode: string;
}

//User Document Type 
export interface IUser extends Document {
    firstName: string;
    lastName: string;
    email: string;
    password: string; 
    role: 'user' | 'admin';
    isAdmin: boolean;
    isVerified: boolean;
    shippingAddress: IAddress;
    usedPromoCodes: mongoose.Types.ObjectId[];
    
    // Custom method to compare password (Parolni solishtirish metodi)
    matchPassword(enteredPassword: string): Promise<boolean>; 
}