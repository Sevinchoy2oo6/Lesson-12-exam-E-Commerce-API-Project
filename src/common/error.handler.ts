export class CustomError extends Error {
    statusCode: number;
    errorDetails?: any[];

    constructor(message: string, statusCode: number, errorDetails?: any[]) {
        super(message);
        this.statusCode = statusCode;
        if (errorDetails) {
            this.errorDetails = errorDetails;
        }

        // Error obyektini to'g'ri meros olish uchun
        if (Error.captureStackTrace) {
            Error.captureStackTrace(this, CustomError);
        }
    }
}