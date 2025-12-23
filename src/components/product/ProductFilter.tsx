import { useState } from 'react'
import { Filter, X, ChevronDown, ChevronUp, Star, MapPin } from 'lucide-react'
import { categories } from '../../data/categories'
import './ProductFilter.css'

const ProductFilter = ({
    filters,
    setFilters,
    isOpen,
    onClose,
    className = ''
}) => {
    const [expandedSections, setExpandedSections] = useState({
        category: true,
        price: true,
        rating: true,
        location: false
    })

    // Toggle section expansion
    const toggleSection = (section) => {
        setExpandedSections(prev => ({
            ...prev,
            [section]: !prev[section]
        }))
    }

    // Handle category change
    const handleCategoryChange = (slug) => {
        setFilters(prev => {
            const currentCategories = prev.categories || []
            const newCategories = currentCategories.includes(slug)
                ? currentCategories.filter(c => c !== slug)
                : [...currentCategories, slug]

            return { ...prev, categories: newCategories }
        })
    }

    // Handle price change
    const handlePriceChange = (type, value) => {
        setFilters(prev => ({
            ...prev,
            priceRange: {
                ...prev.priceRange,
                [type]: value === '' ? '' : parseInt(value)
            }
        }))
    }

    // Handle rating change
    const handleRatingChange = (rating) => {
        setFilters(prev => ({
            ...prev,
            rating: prev.rating === rating ? null : rating
        }))
    }

    return (
        <>
            <div className={`product-filter ${isOpen ? 'open' : ''} ${className}`}>
                <div className="filter-header">
                    <h3>Filter</h3>
                    <button className="close-filter hide-desktop" onClick={onClose}>
                        <X size={24} />
                    </button>
                </div>

                <div className="filter-content">
                    {/* Categories */}
                    <div className="filter-section">
                        <button
                            className="filter-section-header"
                            onClick={() => toggleSection('category')}
                        >
                            <span>Kategori</span>
                            {expandedSections.category ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                        </button>

                        {expandedSections.category && (
                            <div className="filter-options">
                                {categories.map((category) => (
                                    <label key={category.id} className="checkbox-label">
                                        <input
                                            type="checkbox"
                                            checked={filters.categories?.includes(category.slug) || false}
                                            onChange={() => handleCategoryChange(category.slug)}
                                        />
                                        <span className="checkbox-text">{category.name}</span>
                                        <span className="checkbox-count">({category.productCount.toLocaleString()})</span>
                                    </label>
                                ))}
                            </div>
                        )}
                    </div>

                    <hr className="filter-divider" />

                    {/* Price Range */}
                    <div className="filter-section">
                        <button
                            className="filter-section-header"
                            onClick={() => toggleSection('price')}
                        >
                            <span>Harga</span>
                            {expandedSections.price ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                        </button>

                        {expandedSections.price && (
                            <div className="price-inputs">
                                <div className="price-input-group">
                                    <span className="currency-symbol">Rp</span>
                                    <input
                                        type="number"
                                        placeholder="Min"
                                        value={filters.priceRange?.min || ''}
                                        onChange={(e) => handlePriceChange('min', e.target.value)}
                                    />
                                </div>
                                <span className="price-separator">-</span>
                                <div className="price-input-group">
                                    <span className="currency-symbol">Rp</span>
                                    <input
                                        type="number"
                                        placeholder="Max"
                                        value={filters.priceRange?.max || ''}
                                        onChange={(e) => handlePriceChange('max', e.target.value)}
                                    />
                                </div>
                            </div>
                        )}
                    </div>

                    <hr className="filter-divider" />

                    {/* Rating */}
                    <div className="filter-section">
                        <button
                            className="filter-section-header"
                            onClick={() => toggleSection('rating')}
                        >
                            <span>Rating</span>
                            {expandedSections.rating ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                        </button>

                        {expandedSections.rating && (
                            <div className="filter-options">
                                {[5, 4, 3, 2, 1].map((rating) => (
                                    <button
                                        key={rating}
                                        className={`rating-option ${filters.rating === rating ? 'active' : ''}`}
                                        onClick={() => handleRatingChange(rating)}
                                    >
                                        <div className="rating-stars">
                                            {[...Array(5)].map((_, i) => (
                                                <Star
                                                    key={i}
                                                    size={16}
                                                    fill={i < rating ? "var(--color-accent-500)" : "none"}
                                                    color={i < rating ? "var(--color-accent-500)" : "var(--color-gray-300)"}
                                                />
                                            ))}
                                        </div>
                                        <span>& Up</span>
                                    </button>
                                ))}
                            </div>
                        )}
                    </div>

                    <hr className="filter-divider" />

                    {/* Location */}
                    <div className="filter-section">
                        <button
                            className="filter-section-header"
                            onClick={() => toggleSection('location')}
                        >
                            <span>Lokasi</span>
                            {expandedSections.location ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                        </button>

                        {expandedSections.location && (
                            <div className="filter-options">
                                {['Jakarta', 'Bandung', 'Surabaya', 'Medan', 'Yogyakarta'].map((loc) => (
                                    <label key={loc} className="checkbox-label">
                                        <input type="checkbox" />
                                        <span className="checkbox-text">{loc}</span>
                                    </label>
                                ))}
                            </div>
                        )}
                    </div>
                </div>

                <div className="filter-footer hide-desktop">
                    <button
                        className="btn btn-primary btn-block"
                        onClick={onClose}
                    >
                        Terapkan Filter
                    </button>
                </div>
            </div>

            {/* Overlay for mobile */}
            {isOpen && (
                <div
                    className="filter-overlay hide-desktop"
                    onClick={onClose}
                />
            )}
        </>
    )
}

export default ProductFilter
