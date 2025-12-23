import { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import { ChevronRight, ArrowLeft } from 'lucide-react'
import { products } from '../../data/products'
import ProductGallery from '../../components/product/ProductGallery'
import ProductInfo from '../../components/product/ProductInfo'
import SellerCard from '../../components/product/SellerCard'
import ReviewSection from '../../components/product/ReviewSection'
import { Product, Review } from '../../types'
import './ProductDetailPage.css'

const ProductDetailPage = () => {
    const { id } = useParams<{ id: string }>()
    const [product, setProduct] = useState<Product | null>(null)
    const [loading, setLoading] = useState(true)
    const [activeTab, setActiveTab] = useState<'description' | 'specs' | 'reviews'>('description')

    // Mock reviews
    const mockReviews: Review[] = [
        {
            id: 1,
            userName: 'Beni Setiawan',
            userAvatar: 'https://i.pravatar.cc/150?u=beni',
            rating: 5,
            comment: 'Sangat puas dengan kualitas barangnya. Pengiriman juga sangat cepat sampai. Recomended seller!',
            date: '2 hari yang lalu',
            images: ['https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=200']
        },
        {
            id: 2,
            userName: 'Santi Puspa',
            userAvatar: 'https://i.pravatar.cc/150?u=santi',
            rating: 4,
            comment: 'Barang bagus sesuai deskripsi. Cuma packagenya agak penyok sedikit, tapi isinya aman.',
            date: '1 minggu yang lalu'
        }
    ]

    useEffect(() => {
        const foundProduct = products.find(p => p.id === parseInt(id || '0')) as Product
        setProduct(foundProduct)
        setLoading(false)
        window.scrollTo(0, 0)
    }, [id])

    if (loading) return <div className="container" style={{ padding: '4rem 1rem' }}>Memuat produk...</div>

    if (!product) return (
        <div className="container" style={{ padding: '4rem 1rem', textAlign: 'center' }}>
            <h2>Produk tidak ditemukan</h2>
            <Link to="/catalog" className="btn btn-primary mt-4">Kembali ke Katalog</Link>
        </div>
    )

    return (
        <div className="product-detail-page">
            <div className="container">
                {/* Breadcrumbs */}
                <nav className="breadcrumbs hide-mobile">
                    <Link to="/">Home</Link>
                    <ChevronRight size={14} />
                    <Link to="/catalog">Katalog</Link>
                    <ChevronRight size={14} />
                    <Link to={`/catalog?category=${product.category}`} className="capitalize">{product.category}</Link>
                    <ChevronRight size={14} />
                    <span>{product.name}</span>
                </nav>

                <div className="mobile-header hide-desktop">
                    <Link to="/catalog" className="back-btn">
                        <ArrowLeft size={24} />
                    </Link>
                    <h2 className="title">Detail Produk</h2>
                </div>

                <div className="detail-layout">
                    {/* Left: Gallery */}
                    <div className="detail-left">
                        <ProductGallery images={(product as any).images || [product.image]} />
                    </div>

                    {/* Center: Info */}
                    <div className="detail-center">
                        <ProductInfo product={product} />

                        <div className="detail-tabs">
                            <div className="tab-header">
                                <button
                                    className={`tab-btn ${activeTab === 'description' ? 'active' : ''}`}
                                    onClick={() => setActiveTab('description')}
                                >
                                    Deskripsi
                                </button>
                                <button
                                    className={`tab-btn ${activeTab === 'specs' ? 'active' : ''}`}
                                    onClick={() => setActiveTab('specs')}
                                >
                                    Spesifikasi
                                </button>
                                <button
                                    className={`tab-btn ${activeTab === 'reviews' ? 'active' : ''}`}
                                    onClick={() => setActiveTab('reviews')}
                                >
                                    Ulasan ({product.rating ? '2' : '0'})
                                </button>
                            </div>
                            <div className="tab-content">
                                {activeTab === 'description' && (
                                    <div className="description">
                                        {(product as any).description?.split('\n').map((line: string, i: number) => (
                                            <p key={i}>{line}</p>
                                        ))}
                                        {!(product as any).description && <p>Tidak ada deskripsi tambahan.</p>}
                                    </div>
                                )}

                                {activeTab === 'specs' && (
                                    <div className="specs-list">
                                        {(product as any).specs ? (product as any).specs.map((spec: any, i: number) => (
                                            <div key={i} className="spec-item">
                                                <span className="label">{spec.label}</span>
                                                <span className="value">{spec.value}</span>
                                            </div>
                                        )) : <p>Spesifikasi belum tersedia.</p>}
                                    </div>
                                )}

                                {activeTab === 'reviews' && (
                                    <ReviewSection
                                        reviews={mockReviews}
                                        averageRating={product.rating}
                                        totalReviews={12}
                                    />
                                )}
                            </div>
                        </div>
                    </div>

                    {/* Right: Seller & Delivery */}
                    <div className="detail-right hide-tablet">
                        <SellerCard seller={(product as any).seller || { name: 'Toko Resmi', rating: 4.8, location: 'Jakarta' }} />

                        <div className="delivery-info card mt-4">
                            <h3 className="card-title">Pengiriman</h3>
                            <div className="info-item">
                                <span className="label">Ongkir:</span>
                                <span className="value">Mulai dari Rp0</span>
                            </div>
                            <div className="info-item">
                                <span className="label">Estimasi:</span>
                                <span className="value">Tiba 2-3 hari</span>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="mobile-seller-section hide-desktop">
                    <SellerCard seller={(product as any).seller || { name: 'Toko Resmi', rating: 4.8, location: 'Jakarta' }} />
                </div>
            </div>
        </div>
    )
}

export default ProductDetailPage
