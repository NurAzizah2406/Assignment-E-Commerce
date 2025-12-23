import { useState, useEffect, useMemo } from 'react'
import { Zap } from 'lucide-react'
import { flashSaleProducts } from '../../data/products'
import ProductCard from '../../components/product/ProductCard'
import { Product } from '../../types'
import './FlashSalePage.css'

const FlashSalePage = () => {
    const [timeLeft, setTimeLeft] = useState({ hours: 2, minutes: 45, seconds: 30 })
    const [activeCategory, setActiveCategory] = useState('Semua')

    const categories = ['Semua', 'Elektronik', 'Pakaian', 'Tas', 'Sepatu']

    useEffect(() => {
        const timer = setInterval(() => {
            setTimeLeft(prev => {
                const totalSeconds = prev.hours * 3600 + prev.minutes * 60 + prev.seconds
                if (totalSeconds <= 0) return { hours: 23, minutes: 59, seconds: 59 }

                const newTotal = totalSeconds - 1
                return {
                    hours: Math.floor(newTotal / 3600),
                    minutes: Math.floor((newTotal % 3600) / 60),
                    seconds: newTotal % 60
                }
            })
        }, 1000)
        return () => clearInterval(timer)
    }, [])

    const filteredProducts = useMemo(() => {
        if (activeCategory === 'Semua') return flashSaleProducts as Product[]
        return (flashSaleProducts as Product[]).filter(p => p.category?.toLowerCase() === activeCategory.toLowerCase())
    }, [activeCategory])

    const formatNum = (n: number) => n.toString().padStart(2, '0')

    return (
        <div className="flash-sale-page">
            <div className="fs-hero">
                <div className="container">
                    <div className="fs-hero-content">
                        <div className="fs-badge">
                            <Zap size={20} fill="currentColor" />
                            <span>FLASH SALE</span>
                        </div>
                        <h1>Diskon Gila-Gilaan!</h1>
                        <p>Dapatkan produk impianmu dengan harga termurah sebelum kehabisan.</p>

                        <div className="fs-timer-wrapper">
                            <span>Berakhir dalam:</span>
                            <div className="fs-timer">
                                <div className="timer-unit">
                                    <span className="unit-value">{formatNum(timeLeft.hours)}</span>
                                    <span className="unit-label">JAM</span>
                                </div>
                                <span className="timer-sep">:</span>
                                <div className="timer-unit">
                                    <span className="unit-value">{formatNum(timeLeft.minutes)}</span>
                                    <span className="unit-label">MENIT</span>
                                </div>
                                <span className="timer-sep">:</span>
                                <div className="timer-unit">
                                    <span className="unit-value">{formatNum(timeLeft.seconds)}</span>
                                    <span className="unit-label">DETIK</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="fs-hero-pattern"></div>
            </div>

            <div className="fs-category-nav">
                <div className="container">
                    <div className="category-scroll">
                        {categories.map(cat => (
                            <button
                                key={cat}
                                className={`category-tab ${activeCategory === cat ? 'active' : ''}`}
                                onClick={() => setActiveCategory(cat)}
                            >
                                {cat}
                            </button>
                        ))}
                    </div>
                </div>
            </div>

            <section className="fs-content">
                <div className="container">
                    <div className="fs-grid">
                        {filteredProducts.map(product => (
                            <div key={product.id} className="fs-product-wrapper">
                                <ProductCard product={product} />
                                <div className="fs-stock-info">
                                    <div className="stock-label">
                                        <span>Segera Habis!</span>
                                        <span>{product.stockProgress}%</span>
                                    </div>
                                    <div className="stock-bar">
                                        <div
                                            className="stock-fill"
                                            style={{ width: `${product.stockProgress}%` }}
                                        ></div>
                                    </div>
                                </div>
                                <button className="btn btn-primary btn-block fs-buy-btn">
                                    Beli Sekarang
                                </button>
                            </div>
                        ))}
                    </div>

                    {filteredProducts.length === 0 && (
                        <div className="fs-empty">
                            <h3>Tidak ada promo di kategori ini</h3>
                            <p>Coba pilih kategori lain untuk melihat penawaran menarik lainnya.</p>
                            <button
                                className="btn btn-outline"
                                onClick={() => setActiveCategory('Semua')}
                            >
                                Lihat Semua Promo
                            </button>
                        </div>
                    )}
                </div>
            </section>

            <section className="fs-sessions section">
                <div className="container">
                    <div className="section-header">
                        <h2 className="section-title">Sesi Berikutnya</h2>
                    </div>
                    <div className="sessions-grid">
                        <div className="session-card next">
                            <span className="time">12:00</span>
                            <span className="status">Segera Datang</span>
                        </div>
                        <div className="session-card">
                            <span className="time">18:00</span>
                            <span className="status">Akan Datang</span>
                        </div>
                        <div className="session-card">
                            <span className="time">21:00</span>
                            <span className="status">Akan Datang</span>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    )
}

export default FlashSalePage
