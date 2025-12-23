import { MapPin, MessageSquare, Store } from 'lucide-react'
import { Seller } from '../../types'
import './SellerCard.css'

interface SellerCardProps {
    seller?: Seller;
}

const SellerCard = ({ seller }: SellerCardProps) => {
    if (!seller) return null

    return (
        <div className="seller-card card">
            <div className="seller-header">
                <div className="seller-logo">
                    <img src={seller.logo} alt={seller.name} />
                </div>
                <div className="seller-meta">
                    <h3 className="seller-name">{seller.name}</h3>
                    <div className="seller-stats">
                        <span className="rating">⭐ {seller.rating}</span>
                        <span className="separator">|</span>
                        <span>{seller.followers} Pengikut</span>
                    </div>
                </div>
                <button className="btn btn-primary btn-sm hide-mobile">Ikuti</button>
            </div>

            <div className="seller-info">
                <div className="info-item">
                    <MapPin size={16} />
                    <span>{seller.location}</span>
                </div>
                <div className="info-item">
                    <MessageSquare size={16} />
                    <span>Balas Chat: <b>{seller.responseTime}</b></span>
                </div>
            </div>

            <div className="seller-actions">
                <button className="btn btn-outline flex-1">
                    <Store size={18} /> Kunjungi Toko
                </button>
                <button className="btn btn-outline flex-1">
                    <MessageSquare size={18} /> Chat Seller
                </button>
            </div>
        </div>
    )
}

export default SellerCard
