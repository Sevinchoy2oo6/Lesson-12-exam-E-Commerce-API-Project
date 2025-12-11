// Yangi sharh yaratish uchun DTO.
export interface CreateReviewDto {
    productId: string; 
    rating: number;
    comment: string;
}


// Sharhni yangilash uchun DTO.
export interface UpdateReviewDto {
    rating?: number;
    comment?: string;
}