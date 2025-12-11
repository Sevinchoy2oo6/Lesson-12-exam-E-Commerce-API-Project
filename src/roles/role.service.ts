import { Role, IRole } from './role.model';
import { CustomError } from '../common/error.handler';

export class RoleService {


    // Yangi ro'l yaratish (Admin).

    public async createRole(data: IRole): Promise<IRole> {
        const role = await Role.create(data);
        return role;
    }


    // Barcha ro'llarni olish (Admin).

    public async getAllRoles(): Promise<IRole[]> {
        const roles = await Role.find({}).sort({ name: 1 });
        return roles;
    }


    // Ro'lni ID orqali olish (Admin).

    public async getRoleById(id: string): Promise<IRole> {
        const role = await Role.findById(id);
        if (!role) {
            throw new CustomError('Role not found.', 404);
        }
        return role;
    }


    // Ro'lni yangilash (Admin).

    public async updateRole(id: string, data: Partial<IRole>): Promise<IRole> {
        const role = await Role.findById(id);

        if (!role) {
            throw new CustomError('Role not found.', 404);
        }

        // Ma'lumotlarni yangilash
        if (data.name !== undefined) role.name = data.name;
        if (data.description !== undefined) role.description = data.description;
        if (data.permissions !== undefined) role.permissions = data.permissions;
        if (data.isDefault !== undefined) role.isDefault = data.isDefault;

        const updatedRole = await role.save();
        return updatedRole;
    }


    // Ro'lni o'chirish (Admin).

    public async deleteRole(id: string): Promise<void> {
        const result = await Role.findByIdAndDelete(id);
        if (!result) {
            throw new CustomError('Role not found.', 404);
        }
    }


    // Standart (default) rolni topish.
    //Bu AuthService uchun foydali bo'ladi.

    public async getDefaultRole(): Promise<IRole | null> {
        return Role.findOne({ isDefault: true });
    }
}