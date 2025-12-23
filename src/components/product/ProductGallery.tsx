import { useState } from 'react'
import './ProductGallery.css'

const ProductGallery = ({ images = [] }) => {
    const [activeIndex, setActiveIndex] = useState(0)

    if (!images.length) return null

    return (
        <div className="product-gallery">
            <div className="main-image-container">
                <img src={images[activeIndex]} alt="Product view" className="main-image" />
            </div>
            {images.length > 1 && (
                <div className="thumbnail-list">
                    {images.map((img, index) => (
                        <button
                            key={index}
                            className={`thumbnail-btn ${index === activeIndex ? 'active' : ''}`}
                            onClick={() => setActiveIndex(index)}
                        >
                            <img src={img} alt={`Thumbnail ${index + 1}`} />
                        </button>
                    ))}
                </div>
            )}
        </div>
    )
}

export default ProductGallery
