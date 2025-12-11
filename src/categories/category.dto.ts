//Yangi kategoriya yaratish uchun DTO
export interface CreateCategoryDto {
    name: string;
    image?: string;
}

//Kategoriyani yangilash uchun DTO
export interface UpdateCategoryDto {
    name?: string;
    image?: string;
}