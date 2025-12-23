interface FilterState {
    category: string[];
    minPrice: number;
    maxPrice: number;
    rating: number;
}

interface FilterSidebarProps {
    activeFilters: FilterState;
    onFilterChange: (filters: FilterState) => void;
}

function FilterSidebar({ activeFilters, onFilterChange }: FilterSidebarProps) {
    const categories = ['pakaian', 'sepatu', 'elektronik', 'tas', 'aksesoris']

    const handleCategoryChange = (category: string) => {
        const newCategories = activeFilters.category.includes(category)
            ? activeFilters.category.filter(c => c !== category)
            : [...activeFilters.category, category]

        onFilterChange({ ...activeFilters, category: newCategories })
    }

    const handlePriceChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target
        onFilterChange({ ...activeFilters, [name]: Number(value) })
    }

    const handleRatingChange = (rating: number) => {
        onFilterChange({ ...activeFilters, rating: rating === activeFilters.rating ? 0 : rating })
    }

    return (
        <div className="filter-sidebar">
            <div className="filter-section">
                <h3>Kategori</h3>
                <div className="filter-group">
                    {categories.map(cat => (
                        <label key={cat} className="checkbox-label">
                            <input
                                type="checkbox"
                                checked={activeFilters.category.includes(cat)}
                                onChange={() => handleCategoryChange(cat)}
                            />
                            <span className="capitalize">{cat}</span>
                        </label>
                    ))}
                </div>
            </div>

            <div className="filter-section">
                <h3>Harga</h3>
                <div className="price-inputs">
                    <div className="input-group">
                        <span className="prefix">Rp</span>
                        <input
                            type="number"
                            name="minPrice"
                            value={activeFilters.minPrice}
                            onChange={handlePriceChange}
                            placeholder="Min"
                        />
                    </div>
                    <span className="separator">-</span>
                    <div className="input-group">
                        <span className="prefix">Rp</span>
                        <input
                            type="number"
                            name="maxPrice"
                            value={activeFilters.maxPrice}
                            onChange={handlePriceChange}
                            placeholder="Max"
                        />
                    </div>
                </div>
            </div>

            <div className="filter-section">
                <h3>Rating</h3>
                <div className="rating-options">
                    {[4, 3, 2, 1].map(star => (
                        <div
                            key={star}
                            className={`rating-option ${activeFilters.rating === star ? 'active' : ''}`}
                            onClick={() => handleRatingChange(star)}
                        >
                            <div className="stars">
                                {[...Array(5)].map((_, i) => (
                                    <span key={i} className={`star ${i < star ? 'filled' : ''}`}>★</span>
                                ))}
                            </div>
                            <span>& Up</span>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    )
}

export default FilterSidebar
