import { User } from './user.model';
import { CustomError } from '../common/error.handler';
import { IUser } from '../types/user.interface';

export class UserService {
     updateProfile(arg0: string, body: any) {
         throw new Error('Method not implemented.');
     }
     updatePassword(arg0: string, oldPassword: any, newPassword: any) {
         throw new Error('Method not implemented.');
     }
     addAddress(arg0: string, body: any) {
         throw new Error('Method not implemented.');
     }
     deleteAddress(arg0: string, addressId: string) {
         throw new Error('Method not implemented.');
     }
     getUsers() {
         throw new Error('Method not implemented.');
     }
     getUserById(id: string) {
         throw new Error('Method not implemented.');
     }
     updateUser(id: string, body: any) {
         throw new Error('Method not implemented.');
     }
     deleteUser(id: string) {
         throw new Error('Method not implemented.');
     }
     public async getProfile(userId: string): Promise<IUser> {
        // Parolni yashirib (select('-password')) foydalanuvchini topish
        const user = await User.findById(userId).select('-password');

        if (!user) {
            throw new CustomError('User not found.', 404);
        }

        return user;
    }
}