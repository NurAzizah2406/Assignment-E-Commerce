import { Gift, Zap, CreditCard, ChevronRight } from 'lucide-react'
import VoucherCard from '../../components/promo/VoucherCard'
import ProductCard from '../../components/product/ProductCard'
import { products } from '../../data/products'
import { Product } from '../../types'
import './PromoPage.css'

const PromoPage = () => {
    const vouchers = [
        { id: 1, label: 'Gratis Ongkir', value: 'Potongan Rp20rb', minSpend: 'Rp50.000', expiry: '6 Hari' },
        { id: 2, label: 'Cashback', value: '10% s/d Rp50rb', minSpend: 'Rp100.000', expiry: '2 Hari' },
        { id: 3, label: 'Diskon Belanja', value: 'Rp15.000', minSpend: 'Rp75.000', expiry: '5 Hari' },
        { id: 4, label: 'Makan Hemat', value: 'Diskon 50%', minSpend: 'Rp30.000', expiry: '1 Hari' }
    ]

    const partners = [
        { name: 'GoPay', logo: 'https://cdn.icon-icons.com/icons2/2699/PNG/512/gopay_logo_icon_169018.png', promo: 'Cashback 20%' },
        { name: 'ShopeePay', logo: 'https://cdn.icon-icons.com/icons2/2699/PNG/512/shopeepay_logo_icon_169016.png', promo: 'Diskon 15rb' },
        { name: 'OVO', logo: 'https://cdn.icon-icons.com/icons2/2699/PNG/512/ovo_logo_icon_168926.png', promo: 'Bonus 10rb' },
        { name: 'BCA', logo: 'https://cdn.icon-icons.com/icons2/2699/PNG/512/bca_logo_icon_168928.png', promo: 'Potongan 50rb' }
    ]

    const promoProducts = products.slice(0, 4) as Product[]

    return (
        <div className="promo-page">
            <div className="promo-hero">
                <div className="container">
                    <div className="promo-hero-grid">
                        <div className="promo-hero-card large">
                            <div className="promo-hero-content">
                                <span className="p-badge">Limited Time</span>
                                <h1>Promo Puncak 12.12</h1>
                                <p>Diskon hingga 90% untuk semua kategori produk favoritmu.</p>
                                <button className="btn btn-primary">Lihat Penawaran</button>
                            </div>
                            <div className="p-bg" style={{ background: 'linear-gradient(135deg, #FF512F 0%, #DD2476 100%)' }}></div>
                        </div>
                        <div className="promo-hero-side-grid">
                            <div className="promo-hero-card">
                                <div className="promo-hero-content sm">
                                    <h3>Gratis Ongkir</h3>
                                    <p>Tanpa Min. Belanja</p>
                                </div>
                                <div className="p-bg" style={{ background: 'linear-gradient(135deg, #1D976C 0%, #93F9B9 100%)' }}></div>
                            </div>
                            <div className="promo-hero-card">
                                <div className="promo-hero-content sm">
                                    <h3>Cashback 50%</h3>
                                    <p>Khusus Pengguna Baru</p>
                                </div>
                                <div className="p-bg" style={{ background: 'linear-gradient(135deg, #00c6ff 0%, #0072ff 100%)' }}></div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <section className="section container">
                <div className="section-header">
                    <div className="section-title-group">
                        <Gift className="title-icon primary" size={24} />
                        <h2 className="section-title">Klaim Voucher Hari Ini</h2>
                    </div>
                </div>
                <div className="voucher-grid">
                    {vouchers.map(v => (
                        <VoucherCard key={v.id} voucher={v} />
                    ))}
                </div>
            </section>

            <section className="section bg-light">
                <div className="container">
                    <div className="section-header">
                        <div className="section-title-group">
                            <CreditCard className="title-icon secondary" size={24} />
                            <h2 className="section-title">Promo Metode Pembayaran</h2>
                        </div>
                    </div>
                    <div className="partners-grid">
                        {partners.map(p => (
                            <div key={p.name} className="partner-card">
                                <div className="partner-logo">
                                    <img src={p.logo} alt={p.name} />
                                </div>
                                <div className="partner-info">
                                    <h4>{p.name}</h4>
                                    <p>{p.promo}</p>
                                </div>
                                <ChevronRight size={18} className="p-arrow" />
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <section className="section container">
                <div className="section-header">
                    <div className="section-title-group">
                        <Zap className="title-icon accent" size={24} />
                        <h2 className="section-title">Produk Promo Spesial</h2>
                    </div>
                </div>
                <div className="promo-products-grid">
                    {promoProducts.map(p => (
                        <ProductCard key={p.id} product={{ ...p, badge: { type: 'promo', text: 'DISKON' } }} />
                    ))}
                </div>
                <div className="section-footer">
                    <button className="btn btn-outline btn-lg">Lihat Produk Lainnya</button>
                </div>
            </section>
        </div>
    )
}

export default PromoPage
