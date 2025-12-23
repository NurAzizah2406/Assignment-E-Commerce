export const products = [
    {
        id: 1,
        name: 'T-Shirt Cotton Combed 30s Premium',
        slug: 't-shirt-cotton-combed-30s-premium',
        price: 75000,
        originalPrice: 120000,
        discount: 38,
        rating: 4.8,
        ratingCount: 450,
        sold: 1200,
        category: 'pakaian',
        image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        images: [
            'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
            'https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
            'https://images.unsplash.com/photo-1523381210434-271e8be1f52b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
        ],
        location: 'Jakarta Barat',
        badge: { type: 'flash', text: 'Flash Sale' },
        stockProgress: 85,
        description: 'Kaos polos cotton combed 30s premium. Bahan adem, menyerap keringat, dan sangat nyaman digunakan untuk sehari-hari.',
        variants: {
            colors: ['Hitam', 'Putih', 'Navy', 'Maroon'],
            sizes: ['S', 'M', 'L', 'XL', 'XXL']
        },
        seller: {
            id: 's1',
            name: 'Kaos Polos ID',
            logo: 'https://images.unsplash.com/photo-1560066984-138dadb4c035?ixlib=rb-1.2.1&auto=format&fit=crop&w=100&q=80',
            rating: 4.9,
            location: 'Jakarta Barat'
        }
    },
    {
        id: 2,
        name: 'Sneakers Casual White Urban Style',
        slug: 'sneakers-casual-white-urban-style',
        price: 299000,
        originalPrice: 450000,
        discount: 33,
        rating: 4.7,
        ratingCount: 120,
        sold: 540,
        category: 'sepatu',
        image: 'https://images.unsplash.com/photo-1549298916-b41d501d3772?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        location: 'Bandung',
        badge: { type: 'new', text: 'Baru' },
        stockProgress: 45,
        seller: {
            id: 's2',
            name: 'Urban Kicks',
            logo: 'https://i.pravatar.cc/100?u=s2',
            rating: 4.8,
            location: 'Bandung'
        }
    },
    {
        id: 3,
        name: 'Smart Watch Series 7 Pro - Black',
        slug: 'smart-watch-series-7-pro-black',
        price: 450000,
        originalPrice: 650000,
        discount: 31,
        rating: 4.9,
        ratingCount: 890,
        sold: 2100,
        category: 'elektronik',
        image: 'https://images.unsplash.com/photo-1546868871-7041f2a55e12?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        location: 'Surabaya',
        badge: { type: 'flash', text: 'Flash Sale' },
        stockProgress: 92,
        seller: {
            id: 's3',
            name: 'Gadget Store',
            logo: 'https://i.pravatar.cc/100?u=s3',
            rating: 4.9,
            location: 'Surabaya'
        }
    },
    {
        id: 4,
        name: 'Mechanical Keyboard RGB Wireless',
        slug: 'mechanical-keyboard-rgb-wireless',
        price: 850000,
        originalPrice: 1200000,
        discount: 29,
        rating: 4.8,
        ratingCount: 320,
        sold: 450,
        category: 'elektronik',
        image: 'https://images.unsplash.com/photo-1511467687858-23d96c32e4ae?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        location: 'Jakarta Pusat',
        badge: { type: 'flash', text: 'Flash Sale' },
        stockProgress: 60,
        seller: {
            id: 's4',
            name: 'Key Enthusiast',
            logo: 'https://i.pravatar.cc/100?u=s4',
            rating: 4.7,
            location: 'Jakarta Pusat'
        }
    },
    {
        id: 5,
        name: 'Kamera Mirrorless Vlogging Tool',
        slug: 'camera-mirrorless-vlogging',
        price: 7200000,
        originalPrice: 8500000,
        discount: 15,
        rating: 5.0,
        ratingCount: 45,
        sold: 23,
        category: 'elektronik',
        image: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        location: 'Jakarta Selatan',
        badge: { type: 'best', text: 'Terlaris' },
        stockProgress: 20,
        seller: {
            id: 's5',
            name: 'Camera Pro Store',
            logo: 'https://i.pravatar.cc/100?u=s5',
            rating: 5.0,
            location: 'Jakarta Selatan'
        }
    },
    {
        id: 6,
        name: 'Ransel Laptop Anti Maling Waterproof',
        slug: 'backpack-anti-theft',
        price: 185000,
        originalPrice: 350000,
        discount: 47,
        rating: 4.6,
        ratingCount: 1200,
        sold: 3500,
        category: 'tas',
        image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        location: 'Tangerang',
        badge: { type: 'flash', text: 'Flash Sale' },
        stockProgress: 75,
        seller: {
            id: 's6',
            name: 'Travel Gear ID',
            logo: 'https://i.pravatar.cc/100?u=s6',
            rating: 4.6,
            location: 'Tangerang'
        }
    }
]

export const flashSaleProducts = products.filter(p => p.badge?.type === 'flash')
export const bestSellerProducts = products.filter(p => p.badge?.type === 'best')
