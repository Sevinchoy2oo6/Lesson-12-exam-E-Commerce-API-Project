// DTO for creating or updating shipping address
export interface UpdateAddressDto {
    country: string;
    city: string;
    street: string;
    zipCode: string;
}

// DTO for reading address data
export interface AddressResponseDto {
    country: string;
    city: string;
    street: string;
    zipCode: string;
}