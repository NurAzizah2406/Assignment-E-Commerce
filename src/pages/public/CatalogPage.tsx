import { useState, useMemo } from 'react'
import { useSearchParams } from 'react-router-dom'
import { Filter, ChevronDown } from 'lucide-react'
import ProductCard from '../../components/product/ProductCard'
import ProductFilter from '../../components/product/ProductFilter'
import { products } from '../../data/products'
import { Product } from '../../types'
import './CatalogPage.css'

interface FiltersState {
    categories: string[];
    priceRange: { min: string | number; max: string | number };
    rating: number | null;
}

const CatalogPage = () => {
    const [searchParams] = useSearchParams()
    const initialCategory = searchParams.get('category')

    const [isFilterOpen, setIsFilterOpen] = useState(false)
    const [sortBy, setSortBy] = useState('relevant')
    const [filters, setFilters] = useState<FiltersState>({
        categories: initialCategory ? [initialCategory] : [],
        priceRange: { min: '', max: '' },
        rating: null
    })

    // Filter and Sort Logic
    const filteredProducts = useMemo(() => {
        let result = [...products] as Product[]

        // Filter by Price
        if (filters.priceRange.min !== '') {
            result = result.filter(p => p.price >= Number(filters.priceRange.min))
        }
        if (filters.priceRange.max !== '') {
            result = result.filter(p => p.price <= Number(filters.priceRange.max))
        }

        // Filter by Rating
        if (filters.rating) {
            result = result.filter(p => p.rating >= (filters.rating as number))
        }

        // Sort
        switch (sortBy) {
            case 'price_asc':
                result.sort((a, b) => a.price - b.price)
                break
            case 'price_desc':
                result.sort((a, b) => b.price - a.price)
                break
            case 'rating':
                result.sort((a, b) => b.rating - a.rating)
                break
            case 'sold':
                result.sort((a, b) => b.sold - a.sold)
                break
            default:
                break
        }

        return result
    }, [filters, sortBy])

    return (
        <div className="catalog-page">
            <div className="container">
                {/* Header Section */}
                <div className="catalog-header">
                    <div className="catalog-title">
                        <h1>Katalog Produk</h1>
                        <p>Menampilkan {filteredProducts.length} produk</p>
                    </div>

                    <div className="catalog-actions">
                        <button
                            className="btn btn-outline hide-desktop filter-toggle-btn"
                            onClick={() => setIsFilterOpen(true)}
                        >
                            <Filter size={18} /> Filter
                        </button>

                        <div className="sort-dropdown">
                            <span className="sort-label">Urutkan:</span>
                            <div className="select-wrapper">
                                <select
                                    value={sortBy}
                                    onChange={(e) => setSortBy(e.target.value)}
                                    className="sort-select"
                                >
                                    <option value="relevant">Paling Sesuai</option>
                                    <option value="sold">Terlaris</option>
                                    <option value="rating">Rating Tertinggi</option>
                                    <option value="price_asc">Harga Terendah</option>
                                    <option value="price_desc">Harga Tertinggi</option>
                                </select>
                                <ChevronDown size={14} className="select-icon" />
                            </div>
                        </div>
                    </div>
                </div>

                <div className="catalog-content">
                    {/* Sidebar Filter */}
                    <aside className="catalog-sidebar hide-mobile">
                        <ProductFilter
                            filters={filters}
                            setFilters={setFilters}
                        />
                    </aside>

                    {/* Mobile Filter Drawer */}
                    <ProductFilter
                        filters={filters}
                        setFilters={setFilters}
                        isOpen={isFilterOpen}
                        onClose={() => setIsFilterOpen(false)}
                        className="hide-desktop"
                    />

                    {/* Product Grid */}
                    <main className="catalog-grid-wrapper">
                        {filteredProducts.length > 0 ? (
                            <div className="catalog-grid">
                                {filteredProducts.map((product) => (
                                    <ProductCard key={product.id} product={product} />
                                ))}
                            </div>
                        ) : (
                            <div className="empty-state">
                                <div className="empty-icon">
                                    <Filter size={48} />
                                </div>
                                <h3>Produk tidak ditemukan</h3>
                                <p>Coba kurangi filter atau gunakan kata kunci lain</p>
                                <button
                                    className="btn btn-primary"
                                    onClick={() => setFilters({
                                        categories: [],
                                        priceRange: { min: '', max: '' },
                                        rating: null
                                    })}
                                >
                                    Reset Filter
                                </button>
                            </div>
                        )}
                    </main>
                </div>
            </div>
        </div>
    )
}

export default CatalogPage
