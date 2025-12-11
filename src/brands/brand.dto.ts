//Yangi brend yaratish uchun DTO
export interface CreateBrandDto {
    name: string;
    image?: string;
}

//Brendni yangilash uchun DTO
export interface UpdateBrandDto {
    name?: string;
    image?: string;
}