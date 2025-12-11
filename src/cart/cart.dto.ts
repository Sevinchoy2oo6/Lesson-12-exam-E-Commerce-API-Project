//Savatga mahsulot qo'shish yoki sonini yangilash uchun DTO
export interface AddToCartDto {
    productId: string;
    qty: number; // Qo'shilayotgan yoki yangilanayotgan mahsulot soni
}