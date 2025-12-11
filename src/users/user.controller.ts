import { Request, Response } from 'express';
import asyncHandler from '../utils/asyncHandler';
import { UserService } from './user.service';
import { CustomError } from '../common/error.handler';
import { IUser } from '../types/user.interface';

const userService = new UserService();

// PRIVATE CONTROLLERS (Auth)

// GET /api/v1/users/profile 
export const getUserProfile = asyncHandler(async (req: Request, res: Response) => {
    const user = req.user as IUser;
    const profile = await userService.getProfile(user._id.toString());
    res.status(200).json({ success: true, data: profile });
});

// PUT /api/v1/users/profile 
export const updateUserProfile = asyncHandler(async (req: Request, res: Response) => {
    const user = req.user as IUser;
    const updatedProfile = await userService.updateProfile(user._id.toString(), req.body);
    res.status(200).json({ success: true, data: updatedProfile });
});

// PUT /api/v1/users/password 
export const updateUserPassword = asyncHandler(async (req: Request, res: Response) => {
    const user = req.user as IUser;
    await userService.updatePassword(user._id.toString(), req.body.oldPassword, req.body.newPassword);
    res.status(200).json({ success: true, message: 'Password updated successfully.' });
});

// POST /api/v1/users/address 
export const addUserAddress = asyncHandler(async (req: Request, res: Response) => {
    const user = req.user as IUser;
    const updatedUser = await userService.addAddress(user._id.toString(), req.body);
    res.status(201).json({ success: true, data: updatedUser });
});

// DELETE /api/v1/users/address/:addressId 
export const deleteUserAddress = asyncHandler(async (req: Request, res: Response) => {
    const user = req.user as IUser;
    const updatedUser = await userService.deleteAddress(user._id.toString(), req.params.addressId);
    res.status(200).json({ success: true, data: updatedUser });
});

// ADMIN CONTROLLERS

// GET /api/v1/users 
export const getAllUsers = asyncHandler(async (req: Request, res: Response) => {
    const result = await userService.getUsers() as any;
    const users: any[] = result && Array.isArray(result) ? result : [];
    res.status(200).json({ success: true, count: users.length, data: users });
});

// GET /api/v1/users/:id 
export const getUserById = asyncHandler(async (req: Request, res: Response) => {
    const user: any | null = await userService.getUserById(req.params.id);
    if (!user) {
        throw new CustomError('User not found.', 404);
    }
    res.status(200).json({ success: true, data: user });
});

// PUT /api/v1/users/:id 
export const updateUser = asyncHandler(async (req: Request, res: Response) => {
    const updatedUser = await userService.updateUser(req.params.id, req.body);
    res.status(200).json({ success: true, data: updatedUser });
});

// DELETE /api/v1/users/:id 
export const deleteUser = asyncHandler(async (req: Request, res: Response) => {
    await userService.deleteUser(req.params.id);
    res.status(200).json({ success: true, message: 'User deleted successfully.' });
});