import { IAddress } from '../types/user.interface';

// DTO for User Registration
export interface RegisterUserDto {
    firstName: string;
    lastName: string;
    email: string;
    password: string;
    shippingAddress?: IAddress;
}

// DTO for User Login
export interface LoginUserDto {
    email: string;
    password: string;
}

// DTO for successful Authentication Response
export interface AuthResponseDto {
    firstName: string;
    lastName: string;
    email: string;
    role: 'user' | 'admin';
    token: string; // JWT token
}