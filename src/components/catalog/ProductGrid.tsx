import ProductCard from '../product/ProductCard'
import { Product } from '../../types'
import './ProductGrid.css'

interface ProductGridProps {
    products: Product[];
    isLoading?: boolean;
}

function ProductGrid({ products, isLoading }: ProductGridProps) {
    if (isLoading) {
        return (
            <div className="product-grid-loading">
                {[...Array(6)].map((_, i) => (
                    <div key={i} className="skeleton-card"></div>
                ))}
            </div>
        )
    }

    if (products.length === 0) {
        return (
            <div className="empty-state">
                <div className="empty-icon">🔍</div>
                <h3>Produk tidak ditemukan</h3>
                <p>Coba ubah filter atau kata kunci pencarian Anda.</p>
            </div>
        )
    }

    return (
        <div className="product-grid">
            {products.map(product => (
                <ProductCard key={product.id} product={product} />
            ))}
        </div>
    )
}

export default ProductGrid
