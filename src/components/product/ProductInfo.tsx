import { useState } from 'react'
import { Star, ShoppingCart, Heart, Share2 } from 'lucide-react'
import { useCart } from '../../context/CartContext'
import { Product } from '../../types'
import './ProductInfo.css'

interface ProductInfoProps {
    product: Product & {
        ratingCount?: number;
        variants?: { colors?: string[]; sizes?: string[] };
    };
}

const ProductInfo = ({ product }: ProductInfoProps) => {
    const { addToCart } = useCart()
    const [selectedColor, setSelectedColor] = useState<string | null>(product.variants?.colors?.[0] || null)
    const [selectedSize, setSelectedSize] = useState<string | null>(product.variants?.sizes?.[0] || null)
    const [quantity, setQuantity] = useState(1)

    const formatPrice = (value: number) => {
        return new Intl.NumberFormat('id-ID', {
            style: 'currency',
            currency: 'IDR',
            minimumFractionDigits: 0,
            maximumFractionDigits: 0
        }).format(value)
    }

    const handleAddToCart = () => {
        const itemToAdd = {
            ...product,
            selectedColor,
            selectedSize,
            quantity
        }
        addToCart(itemToAdd as any)
    }

    return (
        <div className="product-info-detail">
            <div className="info-header">
                <h1 className="name">{product.name}</h1>
                <div className="meta">
                    <div className="rating">
                        <Star size={18} fill="currentColor" />
                        <span>{product.rating} ({product.ratingCount || 0} ulasan)</span>
                    </div>
                    <span className="separator">•</span>
                    <span className="sold">Terjual {product.sold}</span>
                </div>
            </div>

            <div className="price-section">
                <div className="price-main">{formatPrice(product.price)}</div>
                {product.originalPrice && (
                    <div className="price-original-wrapper">
                        <span className="original">{formatPrice(product.originalPrice)}</span>
                        <span className="discount">-{product.discount}%</span>
                    </div>
                )}
            </div>

            <hr className="divider" />

            {/* Variants */}
            {product.variants?.colors && (
                <div className="variant-section">
                    <h3 className="variant-title">Pilih Warna: <span>{selectedColor}</span></h3>
                    <div className="variant-options">
                        {product.variants.colors.map(color => (
                            <button
                                key={color}
                                className={`variant-btn ${selectedColor === color ? 'active' : ''}`}
                                onClick={() => setSelectedColor(color)}
                            >
                                {color}
                            </button>
                        ))}
                    </div>
                </div>
            )}

            {product.variants?.sizes && (
                <div className="variant-section">
                    <h3 className="variant-title">Pilih Ukuran: <span>{selectedSize}</span></h3>
                    <div className="variant-options">
                        {product.variants.sizes.map(size => (
                            <button
                                key={size}
                                className={`variant-btn ${selectedSize === size ? 'active' : ''}`}
                                onClick={() => setSelectedSize(size)}
                            >
                                {size}
                            </button>
                        ))}
                    </div>
                </div>
            )}

            <div className="quantity-section">
                <h3 className="variant-title">Jumlah</h3>
                <div className="quantity-stepper">
                    <button onClick={() => setQuantity(Math.max(1, quantity - 1))}>-</button>
                    <span>{quantity}</span>
                    <button onClick={() => setQuantity(quantity + 1)}>+</button>
                </div>
            </div>

            <div className="action-buttons">
                <button className="btn btn-primary btn-lg flex-1" onClick={handleAddToCart}>
                    <ShoppingCart size={20} />
                    Tambah ke Keranjang
                </button>
                <button className="btn btn-outline btn-lg">
                    <Heart size={20} />
                </button>
                <button className="btn btn-outline btn-lg">
                    <Share2 size={20} />
                </button>
            </div>
        </div>
    )
}

export default ProductInfo
