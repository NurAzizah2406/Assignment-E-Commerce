import { useState, MouseEvent } from 'react'
import { Link } from 'react-router-dom'
import { Heart, Star, ShoppingCart } from 'lucide-react'
import { useCart } from '../../context/CartContext'
import { Product } from '../../types'
import './ProductCard.css'

interface ProductCardProps {
    product: Product & { badge?: { type: string; text: string } };
}

const ProductCard = ({ product }: ProductCardProps) => {
    const [isWishlisted, setIsWishlisted] = useState(false)
    const [imageLoaded, setImageLoaded] = useState(false)
    const { addToCart } = useCart()

    const {
        id,
        name,
        image,
        price,
        originalPrice,
        discount,
        rating,
        sold,
        location,
        badge
    } = product

    const formatPrice = (value: number) => {
        return new Intl.NumberFormat('id-ID', {
            style: 'currency',
            currency: 'IDR',
            minimumFractionDigits: 0,
            maximumFractionDigits: 0
        }).format(value)
    }

    const handleWishlist = (e: MouseEvent) => {
        e.preventDefault()
        e.stopPropagation()
        setIsWishlisted(!isWishlisted)
    }

    const handleAddToCart = (e: MouseEvent) => {
        e.preventDefault()
        e.stopPropagation()
        addToCart(product)
    }

    return (
        <Link to={`/product/${id}`} className="product-card">
            <div className="product-image-container">
                {!imageLoaded && <div className="product-image-skeleton skeleton" />}
                <img
                    src={image}
                    alt={name}
                    className={`product-image ${imageLoaded ? 'loaded' : ''}`}
                    onLoad={() => setImageLoaded(true)}
                    loading="lazy"
                />

                {badge && (
                    <span className={`product-badge badge-${badge.type}`}>
                        {badge.text}
                    </span>
                )}

                {discount && (
                    <span className="discount-badge">-{discount}%</span>
                )}

                <button
                    className={`wishlist-btn ${isWishlisted ? 'active' : ''}`}
                    onClick={handleWishlist}
                    aria-label={isWishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
                >
                    <Heart size={18} fill={isWishlisted ? 'currentColor' : 'none'} />
                </button>

                <button
                    className="quick-add-btn"
                    onClick={handleAddToCart}
                    aria-label="Add to cart"
                >
                    <ShoppingCart size={18} />
                </button>
            </div>

            <div className="product-info">
                <h3 className="product-name">{name}</h3>

                <div className="product-price">
                    <span className="price">{formatPrice(price)}</span>
                    {originalPrice && (
                        <span className="price-original">{formatPrice(originalPrice)}</span>
                    )}
                </div>

                <div className="product-meta">
                    <div className="rating">
                        <Star size={14} fill="currentColor" />
                        <span>{rating}</span>
                    </div>
                    <span className="separator">|</span>
                    <span className="sold">Terjual {sold >= 1000 ? `${(sold / 1000).toFixed(1)}rb` : sold}</span>
                </div>

                {location && (
                    <div className="product-location">
                        <span>{location}</span>
                    </div>
                )}
            </div>
        </Link>
    )
}

export default ProductCard
