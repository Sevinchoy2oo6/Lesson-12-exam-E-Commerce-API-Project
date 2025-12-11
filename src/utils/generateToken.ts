import jwt, { Secret, SignOptions } from 'jsonwebtoken';

const generateToken = (id: string): string => {

    const secret: Secret = process.env.JWT_SECRET as Secret;
    const expiry: string | undefined = process.env.JWT_EXPIRE;

    if (!secret || !expiry) {
        throw new Error('JWT_SECRET or JWT_EXPIRE not defined in environment.');
    }

    // Options obyektini yaratish
    const options: SignOptions = {
        // @ts-ignore
        expiresIn: expiry,
    };

    return jwt.sign({ id }, secret, options);
};

export default generateToken;