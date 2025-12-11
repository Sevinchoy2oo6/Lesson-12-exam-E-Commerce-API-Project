import { User } from './user.model';
import { CustomError } from '../common/error.handler';
import { UpdateAddressDto, AddressResponseDto } from './address.dto';

export class AddressService {

    public async updateAddress(userId: string, data: UpdateAddressDto): Promise<AddressResponseDto> {

        //Foydalanuvchini topish
        const user = await User.findById(userId);

        if (!user) {
            throw new CustomError('User not found.', 404);
        }

        //Manzil ma'lumotlarini yangilash
        user.shippingAddress = data;
        await user.save();

        return {
            country: user.shippingAddress.country,
            city: user.shippingAddress.city,
            street: user.shippingAddress.street,
            zipCode: user.shippingAddress.zipCode,
        };
    }

    public async getAddress(userId: string): Promise<AddressResponseDto | null> {
        const user = await User.findById(userId).select('shippingAddress');

        if (!user) {
            throw new CustomError('User not found.', 404);
        }

        if (!user.shippingAddress || !user.shippingAddress.country) {
            return null;
        }

        return user.shippingAddress;
    }
}