import mongoose from 'mongoose';
import * as dotenv from 'dotenv'

const connectDB = async (): Promise<void> => {
    try {
        const uri: string | undefined = process.env.MONGODB_URI;

        if (!uri) {
            console.error("MONGODB_URI is not defined.");
            process.exit(1);
        }

        const conn = await mongoose.connect(uri);

        console.log(`MongoDB Connected Successfully: ${conn.connection.host}`);
    } catch (error) {
        const message = (error instanceof Error) ? error.message : "Unknown MongoDB connection error";
        console.error(`MongoDB Connection Error: ${message}`);
        process.exit(1);
    }
};

export default connectDB;