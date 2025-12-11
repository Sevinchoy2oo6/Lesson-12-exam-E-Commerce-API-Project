import { Request, Response } from 'express';
import asyncHandler from '../utils/asyncHandler';
import { RoleService } from './role.service';
import { IRole } from '../types/role.interface';

const roleService = new RoleService();

// GET /api/v1/roles (Admin)
export const getRoles = asyncHandler(async (req: Request, res: Response) => {
    const roles = await roleService.getAllRoles();
    res.status(200).json({
        success: true,
        count: roles.length,
        data: roles,
    });
});

// GET /api/v1/roles/:id (Admin)
export const getRoleById = asyncHandler(async (req: Request, res: Response) => {
    const role = await roleService.getRoleById(req.params.id);
    res.status(200).json({
        success: true,
        data: role,
    });
});

// POST /api/v1/roles (Admin)
export const createRole = asyncHandler(async (req: Request, res: Response) => {
    const data: IRole = req.body;
    const role = await roleService.createRole(data);
    res.status(201).json({
        success: true,
        message: 'Role created successfully.',
        data: role,
    });
});

// PUT /api/v1/roles/:id (Admin)
export const updateRole = asyncHandler(async (req: Request, res: Response) => {
    const data: Partial<IRole> = req.body;
    const roleId = req.params.id;
    const role = await roleService.updateRole(roleId, data);
    res.status(200).json({
        success: true,
        message: 'Role updated successfully.',
        data: role,
    });
});

// DELETE /api/v1/roles/:id (Admin)
export const deleteRole = asyncHandler(async (req: Request, res: Response) => {
    const roleId = req.params.id;
    await roleService.deleteRole(roleId);
    res.status(200).json({
        success: true,
        message: 'Role deleted successfully.',
        data: {},
    });
});