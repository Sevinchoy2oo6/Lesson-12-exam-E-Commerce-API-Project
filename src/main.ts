import express, { Application, Request, Response, NextFunction } from 'express';
import * as dotenv from 'dotenv';
import connectDB from './config/db.config';
// ROUTES IMPORTS
import productRoutes from './products/product.routes';
import orderRoutes from './orders/order.routes';
import cartRoutes from './cart/cart.routes';
import wishlistRoutes from './wishlist/wishlist.routes';
import brandRoutes from './brands/brand.routes';
import categoryRoutes from './categories/category.routes';
import paymentRoutes from './payment/payment.routes';
import promoRoutes from './promo/promo.routes';
import reviewRoutes from './reviews/review.routes';
import roleRoutes from './roles/role.routes';
import authRoutes from './auth/auth.routes';
import userRoutes from './users/user.routes';

// SWAGGER IMPORTS (Yana o'chirildi, toki ishga tushish xatosiz bo'lsin)
import swaggerUi from 'swagger-ui-express';
import { swaggerSpec } from './config/swagger.config';

// ERROR & SECURITY IMPORTS
import { notFound, errorHandler } from './common/error.middleware';
import helmet from 'helmet';
import cors from 'cors';

// Load environment variables
dotenv.config();

// Initialize the Express app
const app: Application = express();

// GLOBAL MIDDLEWARES
app.use(express.json()); // JSON parsing
app.use(helmet()); // Security headers
app.use(cors({
    origin: '*',
    methods: ['GET', 'POST', 'PUT', 'DELETE'],
}));

// Database Connection
connectDB();

// Define Port
const PORT: number = parseInt(process.env.PORT || '5000', 10);

// ROUTES SETUP 
app.use('/api/v1/auth', authRoutes);
app.use('/api/v1/users', userRoutes);
app.use('/api/v1/products', productRoutes);
app.use('/api/v1/orders', orderRoutes);
app.use('/api/v1/cart', cartRoutes);
app.use('/api/v1/wishlist', wishlistRoutes);
app.use('/api/v1/brands', brandRoutes);
app.use('/api/v1/categories', categoryRoutes);
app.use('/api/v1/payment', paymentRoutes);
app.use('/api/v1/promo', promoRoutes);
app.use('/api/v1/reviews', reviewRoutes);
app.use('/api/v1/roles', roleRoutes);

// SWAGGER SETUP (Xavfsizlik uchun comment holatiga qaytarildi)
// Terminalda "cstNode" xatosi chiqmasligi uchun shu holatda qoldiriladi.
// app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec)); 
// app.use('/api-docs-json', (req, res) => res.json(swaggerSpec)); 

// Simple Test Route
app.get('/', (req, res) => {
    res.send('E-Store Backend API (TypeScript) is Running!');
});

// ERROR HANDLING MIDDLEWARES
app.use(notFound);
app.use(errorHandler);

// Start the server
app.listen(PORT, () => {
    console.log(`Server running in ${process.env.NODE_ENV || 'development'} mode on port ${PORT}`);
});