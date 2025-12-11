import mongoose, { Schema, Document } from 'mongoose';
import bcrypt from 'bcryptjs';
import { IUser, IAddress } from '../types/user.interface';

// Shipping Address Schema
const addressSchema: Schema<IAddress> = new Schema({
    country: { type: String, default: null },
    city: { type: String, default: null },
    street: { type: String, default: null },
    zipCode: { type: String, default: null }
}, { _id: false });

// Main User Schema 
const userSchema: Schema<IUser> = new Schema({
    firstName: { type: String, required: true, trim: true },
    lastName: { type: String, required: true, trim: true },
    email: {
        type: String,
        required: true,
        unique: true,
        lowercase: true,
        trim: true
    },
    password: {
        type: String,
        required: true,
        select: false // Parolni yuklaganda yashirish
    },
    role: {
        type: String,
        enum: ['user', 'admin'],
        default: 'user'
    },
    isVerified: { type: Boolean, default: false },
    shippingAddress: addressSchema,
    usedPromoCodes: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: 'PromoCode'
    }]
}, { timestamps: true });


// SCHEMA HOOK: Parolni saqlashdan oldin hash qilish
userSchema.pre<IUser>('save', async function () {
    if (!this.isModified('password')) {
        return;
    }
    const salt = await bcrypt.genSalt(10);
    this.password = await bcrypt.hash(this.password, salt);

});

// CUSTOM METHOD: Parolni solishtirish
userSchema.methods.matchPassword = async function (enteredPassword: string): Promise<boolean> {
    return await bcrypt.compare(enteredPassword, this.password);
};

export const User = mongoose.model<IUser>('User', userSchema);