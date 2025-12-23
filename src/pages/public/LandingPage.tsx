import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import {
    ChevronRight,
    ChevronLeft,
    Zap,
    Clock,
    TrendingUp,
    Sparkles,
    ArrowRight
} from 'lucide-react'
import ProductCard from '../../components/product/ProductCard'
import { products, flashSaleProducts, bestSellerProducts } from '../../data/products'
import { categories } from '../../data/categories'
import { Product } from '../../types'
import './LandingPage.css'

const LandingPage = () => {
    const [currentSlide, setCurrentSlide] = useState(0)
    const [flashSaleTime, setFlashSaleTime] = useState({ hours: 2, minutes: 45, seconds: 30 })

    const heroSlides = [
        {
            id: 1,
            title: 'Mega Sale 12.12',
            subtitle: 'Diskon hingga 80% + Gratis Ongkir',
            cta: 'Belanja Sekarang',
            bgGradient: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            image: 'https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?w=800&h=400&fit=crop'
        },
        {
            id: 2,
            title: 'Tech Week',
            subtitle: 'Gadget terbaru dengan harga spesial',
            cta: 'Lihat Promo',
            bgGradient: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
            image: 'https://images.unsplash.com/photo-1468495244123-6c6c332eeece?w=800&h=400&fit=crop'
        },
        {
            id: 3,
            title: 'Fashion Festival',
            subtitle: 'Koleksi terbaru branded fashion',
            cta: 'Explore',
            bgGradient: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
            image: 'https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?w=800&h=400&fit=crop'
        }
    ]

    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentSlide((prev) => (prev + 1) % heroSlides.length)
        }, 5000)
        return () => clearInterval(interval)
    }, [heroSlides.length])

    useEffect(() => {
        const interval = setInterval(() => {
            setFlashSaleTime((prev) => {
                if (prev.seconds > 0) {
                    return { ...prev, seconds: prev.seconds - 1 }
                } else if (prev.minutes > 0) {
                    return { ...prev, minutes: prev.minutes - 1, seconds: 59 }
                } else if (prev.hours > 0) {
                    return { hours: prev.hours - 1, minutes: 59, seconds: 59 }
                }
                return { hours: 23, minutes: 59, seconds: 59 }
            })
        }, 1000)
        return () => clearInterval(interval)
    }, [])

    const nextSlide = () => setCurrentSlide((prev) => (prev + 1) % heroSlides.length)
    const prevSlide = () => setCurrentSlide((prev) => (prev - 1 + heroSlides.length) % heroSlides.length)

    const formatTime = (num: number) => num.toString().padStart(2, '0')

    return (
        <div className="landing-page">
            <section className="hero-section">
                <div className="hero-slider">
                    {heroSlides.map((slide, index) => (
                        <div
                            key={slide.id}
                            className={`hero-slide ${index === currentSlide ? 'active' : ''}`}
                            style={{ background: slide.bgGradient }}
                        >
                            <div className="container hero-content">
                                <div className="hero-text">
                                    <h1 className="hero-title">{slide.title}</h1>
                                    <p className="hero-subtitle">{slide.subtitle}</p>
                                    <Link to="/catalog" className="btn btn-lg hero-cta">
                                        {slide.cta}
                                        <ArrowRight size={20} />
                                    </Link>
                                </div>
                                <div className="hero-image">
                                    <img src={slide.image} alt={slide.title} />
                                </div>
                            </div>
                        </div>
                    ))}

                    <button className="hero-nav hero-prev" onClick={prevSlide}>
                        <ChevronLeft size={24} />
                    </button>
                    <button className="hero-nav hero-next" onClick={nextSlide}>
                        <ChevronRight size={24} />
                    </button>

                    <div className="hero-dots">
                        {heroSlides.map((_, index) => (
                            <button
                                key={index}
                                className={`hero-dot ${index === currentSlide ? 'active' : ''}`}
                                onClick={() => setCurrentSlide(index)}
                            />
                        ))}
                    </div>
                </div>
            </section>

            <section className="section categories-section">
                <div className="container">
                    <div className="section-header">
                        <h2 className="section-title">Kategori</h2>
                        <Link to="/catalog" className="section-link">
                            Lihat Semua <ChevronRight size={18} />
                        </Link>
                    </div>

                    <div className="categories-grid">
                        {categories.slice(0, 10).map((category) => (
                            <Link
                                key={category.id}
                                to={`/catalog?category=${category.slug}`}
                                className="category-card"
                            >
                                <div className="category-icon">{category.icon}</div>
                                <span className="category-name">{category.name}</span>
                            </Link>
                        ))}
                    </div>
                </div>
            </section>

            <section className="section flash-sale-section">
                <div className="container">
                    <div className="flash-sale-header">
                        <div className="flash-sale-title">
                            <Zap size={28} className="flash-icon" />
                            <h2>Flash Sale</h2>
                        </div>
                        <div className="flash-sale-timer">
                            <Clock size={18} />
                            <span>Berakhir dalam</span>
                            <div className="timer-boxes">
                                <span className="timer-box">{formatTime(flashSaleTime.hours)}</span>
                                <span className="timer-separator">:</span>
                                <span className="timer-box">{formatTime(flashSaleTime.minutes)}</span>
                                <span className="timer-separator">:</span>
                                <span className="timer-box">{formatTime(flashSaleTime.seconds)}</span>
                            </div>
                        </div>
                        <Link to="/flash-sale" className="btn btn-outline btn-sm">
                            Lihat Semua
                        </Link>
                    </div>

                    <div className="products-scroll">
                        {flashSaleProducts.map((product) => (
                            <div key={product.id} className="product-scroll-item">
                                <ProductCard product={product as Product} />
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <section className="section promo-section">
                <div className="container">
                    <div className="promo-grid">
                        <div className="promo-banner promo-large">
                            <div className="promo-content">
                                <span className="promo-badge">Exclusive</span>
                                <h3>Gratis Ongkir</h3>
                                <p>Min. belanja Rp50.000</p>
                                <Link to="/promo" className="btn btn-sm">Klaim Sekarang</Link>
                            </div>
                            <div className="promo-bg" style={{ background: 'linear-gradient(135deg, #11998e 0%, #38ef7d 100%)' }} />
                        </div>
                        <div className="promo-banner">
                            <div className="promo-content">
                                <span className="promo-badge">Weekend</span>
                                <h3>Cashback 30%</h3>
                                <p>Pakai GoPay</p>
                            </div>
                            <div className="promo-bg" style={{ background: 'linear-gradient(135deg, #fc4a1a 0%, #f7b733 100%)' }} />
                        </div>
                        <div className="promo-banner">
                            <div className="promo-content">
                                <span className="promo-badge">New User</span>
                                <h3>Voucher Rp50K</h3>
                                <p>Daftar sekarang</p>
                            </div>
                            <div className="promo-bg" style={{ background: 'linear-gradient(135deg, #8E2DE2 0%, #4A00E0 100%)' }} />
                        </div>
                    </div>
                </div>
            </section>

            <section className="section">
                <div className="container">
                    <div className="section-header">
                        <div className="section-title-group">
                            <TrendingUp size={24} className="title-icon" />
                            <h2 className="section-title">Best Seller</h2>
                        </div>
                        <Link to="/catalog" className="section-link">
                            Lihat Semua <ChevronRight size={18} />
                        </Link>
                    </div>

                    <div className="products-grid">
                        {bestSellerProducts.slice(0, 6).map((product) => (
                            <ProductCard key={product.id} product={product as Product} />
                        ))}
                    </div>
                </div>
            </section>

            <section className="section">
                <div className="container">
                    <div className="section-header">
                        <div className="section-title-group">
                            <Sparkles size={24} className="title-icon" />
                            <h2 className="section-title">Rekomendasi Untukmu</h2>
                        </div>
                        <Link to="/catalog" className="section-link">
                            Lihat Semua <ChevronRight size={18} />
                        </Link>
                    </div>

                    <div className="products-grid">
                        {products.map((product) => (
                            <ProductCard key={product.id} product={product as Product} />
                        ))}
                    </div>

                    <div className="section-footer">
                        <Link to="/catalog" className="btn btn-secondary btn-lg">
                            Lihat Lebih Banyak
                        </Link>
                    </div>
                </div>
            </section>
        </div>
    )
}

export default LandingPage
