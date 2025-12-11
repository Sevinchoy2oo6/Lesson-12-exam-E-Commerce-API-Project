import { IUser } from '../user.interface';

// Express modulini kengaytirish
declare global {
    namespace Express {
        interface Request {
            user: IUser; 
        }
    }
}