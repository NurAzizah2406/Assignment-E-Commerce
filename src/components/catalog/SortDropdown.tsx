import './SortDropdown.css'

interface SortDropdownProps {
    value: string;
    onChange: (value: string) => void;
}

function SortDropdown({ value, onChange }: SortDropdownProps) {
    const options = [
        { value: 'relevance', label: 'Paling Relevan' },
        { value: 'price_asc', label: 'Harga Terrendah' },
        { value: 'price_desc', label: 'Harga Tertinggi' },
        { value: 'rating', label: 'Rating Tertinggi' },
        { value: 'best_selling', label: 'Paling Laris' }
    ]

    return (
        <div className="sort-dropdown">
            <label htmlFor="sort-select">Urutkan:</label>
            <select
                id="sort-select"
                value={value}
                onChange={(e) => onChange(e.target.value)}
                className="sort-select"
            >
                {options.map(option => (
                    <option key={option.value} value={option.value}>
                        {option.label}
                    </option>
                ))}
            </select>
        </div>
    )
}

export default SortDropdown
