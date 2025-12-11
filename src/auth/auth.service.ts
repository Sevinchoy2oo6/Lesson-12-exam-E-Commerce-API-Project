import { IUser } from '../types/user.interface';
import { User } from '../users/user.model';
import { RegisterUserDto, LoginUserDto, AuthResponseDto } from './auth.dto';
import generateToken from '../utils/generateToken';
import { CustomError } from '../common/error.handler';
import { CartService } from '../cart/cart.service';

interface ILoginData extends LoginUserDto {
    mergeItems?: { productId: string; quantity: number }[];
}

export class AuthService {
    private cartService: CartService;

    constructor() {
        this.cartService = new CartService();
    }

    public async register(data: RegisterUserDto): Promise<AuthResponseDto> {
        const { email, password, firstName, lastName } = data;

        const userExists = await User.findOne({ email });

        if (userExists) {
            throw new CustomError('User with this email already exists.', 400);
        }

        const user: IUser = await User.create({
            firstName,
            lastName,
            email,
            password,
        });

        if (user) {
            const token = generateToken(user._id.toString());

            return {
                firstName: user.firstName,
                lastName: user.lastName,
                email: user.email,
                role: user.role,
                token,
            };
        } else {
            throw new CustomError('Invalid user data received.', 500);
        }
    }

    //Foydalanuvchini tizimga kiritish va (agar mavjud bo'lsa) savatni birlashtirish
    public async login(data: ILoginData): Promise<AuthResponseDto> {
        const { email, password, mergeItems } = data;

        const user = await User.findOne({ email }).select('+password');

        if (user && (await user.matchPassword(password))) {

            //Savatni birlashtirish (Cart Merging) logikasi
            if (mergeItems && mergeItems.length > 0) {
                try {
                    await this.cartService.mergeAnonymousCart(user._id.toString(), mergeItems);
                } catch (error) {
                    console.error("Cart merging failed:", error);
                }
            }

            const token = generateToken(user._id.toString());

            return {
                firstName: user.firstName,
                lastName: user.lastName,
                email: user.email,
                role: user.role,
                token,
            };
        } else {
            throw new CustomError('Invalid email or password.', 401);
        }
    }
}