import swaggerJsdoc from 'swagger-jsdoc';

const options: swaggerJsdoc.Options = {
    definition: {
        openapi: '3.0.0',
        info: {
            title: 'E-Commerce API Documentation',
            version: '1.0.0',
            description: 'Backend project APIs for Lesson 12 exam.',
        },
        servers: [
            {
                url: '/api/v1',
                description: 'Main API server'
            },
        ],
        components: {
            securitySchemes: {
                BearerAuth: {
                    type: 'http',
                    scheme: 'bearer',
                    bearerFormat: 'JWT',
                },
            },
            // Schemas
            schemas: {
                RegisterInput: {
                    type: 'object',
                    required: ['email', 'password', 'name'],
                    properties: {
                        name: { type: 'string' },
                        email: { type: 'string', format: 'email' },
                        password: { type: 'string', format: 'password' },
                    },
                },
                LoginInput: {
                    type: 'object',
                    required: ['email', 'password'],
                    properties: {
                        email: { type: 'string', format: 'email' },
                        password: { type: 'string', format: 'password' },
                    },
                },
                ReviewInput: {
                    type: 'object',
                    required: ['rating', 'comment'],
                    properties: {
                        rating: { type: 'number', minimum: 1, maximum: 5 },
                        comment: { type: 'string' },
                    },
                },
                ProductInput: {
                    type: 'object',
                    required: ['name', 'price', 'category', 'brand'],
                    properties: {
                        name: { type: 'string' },
                        price: { type: 'number' },
                        description: { type: 'string' },
                        countInStock: { type: 'integer' },
                        category: { type: 'string', description: 'Category ID' },
                        brand: { type: 'string', description: 'Brand ID' },
                    }
                },
                PromoInput: {
                    type: 'object',
                    required: ['code', 'discountType', 'value'],
                    properties: {
                        code: { type: 'string' },
                        discountType: { type: 'string', enum: ['percentage', 'fixed'] },
                        value: { type: 'number' },
                        expirationDate: { type: 'string', format: 'date-time' },
                    }
                },
                OrderInput: {
                    type: 'object',
                    required: ['orderItems', 'shippingAddress', 'paymentMethod', 'itemsPrice', 'shippingPrice', 'taxPrice', 'totalPrice'],
                    properties: {
                        orderItems: {
                            type: 'array',
                            items: {
                                type: 'object',
                                properties: {
                                    name: { type: 'string' },
                                    qty: { type: 'number' },
                                    price: { type: 'number' },
                                    product: { type: 'string', description: 'Product ID' }
                                }
                            }
                        },
                        shippingAddress: {
                            type: 'object',
                            properties: {
                                address: { type: 'string' },
                                city: { type: 'string' },
                                postalCode: { type: 'string' },
                                country: { type: 'string' }
                            }
                        },
                        paymentMethod: { type: 'string' },
                        itemsPrice: { type: 'number' },
                        shippingPrice: { type: 'number' },
                        taxPrice: { type: 'number' },
                        totalPrice: { type: 'number' },
                        promoCode: { type: 'string', required: false }
                    }
                }
            }
        }
    },
    apis: ['src/**/*.routes.ts', 'src/**/*.yaml'], // Scan all route files
};

export const swaggerSpec = swaggerJsdoc(options);