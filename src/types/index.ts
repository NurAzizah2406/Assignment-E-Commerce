export interface User {
    name: string;
    email: string;
    avatar: string;
    joinDate: string;
    hasStore: boolean;
    storeInfo: StoreInfo | null;
}

export interface StoreInfo {
    name: string;
    slug: string;
    address: string;
    city: string;
    joinedAt?: string;
    rating?: number;
    followers?: number;
    logo?: string;
}

export interface Product {
    id: number;
    name: string;
    price: number;
    originalPrice?: number;
    image: string;
    category: string;
    rating: number;
    sold: number;
    discount?: number;
    stockProgress?: number;
    location?: string;
}

export interface CartItem extends Product {
    quantity: number;
    selectedColor?: string | null;
    selectedSize?: string | null;
}

export interface Order {
    id: string;
    date: string;
    total: number;
    status: 'pending' | 'shipping' | 'completed' | 'canceled';
    items: CartItem[];
}

export interface Review {
    id: number;
    userName: string;
    userAvatar: string;
    rating: number;
    comment: string;
    date: string;
    images?: string[];
}

export interface Seller {
    name: string;
    logo: string;
    rating: number;
    followers: number;
    location: string;
    responseTime: string;
}
